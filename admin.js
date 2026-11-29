(() => {
'use strict';
const $ = id => document.getElementById(id), API = window.CONFIG.endpoint;
const st = { get(){ try { return localStorage.getItem('jeton'); } catch { return null; } }, set(v){ try { v ? localStorage.setItem('jeton', v) : localStorage.removeItem('jeton'); } catch {} } };
let jeton = st.get(), R = [], G = {}, enCours = null, moi = '', CPT = [];
const MSG = { identifiants:'E-mail ou mot de passe incorrect.', bloque:'Trop d’essais. Réessayez dans 15 minutes.', occupe:'Le serveur est occupé, réessayez.', invalide:'Vérifiez les champs : ils ne sont pas acceptés.', actuel:'Votre mot de passe actuel est incorrect.', interdit:'Vous ne pouvez pas modifier ce compte.', absent:'Cette réponse n’existe plus. Actualisez.', reseau:'Connexion impossible. Vérifiez internet et réessayez.' };
async function api(o){
  let j;
  const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
  try { j = await (await fetch(API, { method:'POST', body:JSON.stringify({ ...o, jeton }), credentials:'omit', referrerPolicy:'no-referrer', signal:c.signal })).json(); }
  catch { throw new Error('reseau'); } finally { clearTimeout(t); }
  if (!j.ok) { if (j.erreur === 'session') porte(); throw new Error(j.erreur || 'occupe'); }
  return j;
}
const dire = e => MSG[e.message] || '';
function porte(){ jeton = null; st.set(null); R = []; $('liste').textContent = ''; $('app').hidden = true; $('porte').hidden = false; for (const d of ['fiche','dcompte']) if ($(d).open) $(d).close(); CPT = []; $('lcomptes').textContent = ''; }
async function cle(email, mdp){
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(mdp), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name:'PBKDF2', hash:'SHA-256', salt:e.encode('mariage-eli-haya|' + email.trim().toLowerCase()), iterations:310000 }, k, 256);
  return Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
}
$('voir').onchange = e => $('mdp').type = e.target.checked ? 'text' : 'password';
$('connexion').onsubmit = async e => {
  e.preventDefault(); $('errPorte').textContent = '';
  if (!$('email').value.trim() || !$('mdp').value) { $('errPorte').textContent = 'Entrez votre e-mail et votre mot de passe.'; return; }
  $('entrer').disabled = true; $('entrer').textContent = 'Connexion…';
  try { const j = await api({ action:'connexion', email:$('email').value.trim(), cle:await cle($('email').value, $('mdp').value) }); jeton = j.jeton; st.set(jeton); $('mdp').value = ''; await ouvre(); }
  catch (x) { $('errPorte').textContent = dire(x) || MSG.occupe; }
  $('entrer').disabled = false; $('entrer').textContent = 'Se connecter';
};
async function ouvre(){
  $('porte').hidden = true; $('app').hidden = false; $('etat').textContent = 'Chargement…';
  try { const j = await api({ action:'tout' }); R = j.reponses; G = j.reglages; moi = j.moi; CPT = j.comptes; rendre(); remplir(); comptes(); }
  catch (x) { if (jeton) $('etat').textContent = dire(x); }
}
$('sortir').onclick = async () => { try { await api({ action:'deconnexion' }); } catch {} porte(); };
document.querySelectorAll('[data-onglet]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-onglet]').forEach(x => x.setAttribute('aria-pressed', x === b)); for (const i of ['reponses','site','comptes']) $(i).hidden = i !== b.dataset.onglet; scrollTo(0, 0); });

/* Réponses */
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; e.textContent = x; return e; }, somme = (f, k = 'nombre') => R.filter(f).reduce((a, r) => a + r[k], 0);
function rendre(){
  $('totaux').replaceChildren(...[['personnes', somme(() => 1)], ['hommes', somme(() => 1, 'hommes')], ['femmes', somme(() => 1, 'femmes')], ['enfants', somme(() => 1, 'enfants')], ['famille Ouaki', somme(r => r.famille === 'Ouaki')], ['famille Chiche', somme(r => r.famille === 'Chiche')], ['ont dit oui', R.filter(r => r.presence === 'oui').length], ['ont dit non', R.filter(r => r.presence === 'non').length]].map(([a, b]) => { const d = document.createElement('div'); d.append(el('dt', '', a), el('dd', '', b)); return d; }));
  const q = $('q').value.toLowerCase(), fp = $('fp').value, ff = $('ff').value, nom = r => (r.prenom + ' ' + r.nom).trim(), vus = new Map();
  R.forEach(r => vus.set(nom(r).toLowerCase(), (vus.get(nom(r).toLowerCase()) || 0) + 1));
  const l = R.filter(r => (!fp || r.presence === fp) && (!ff || r.famille === ff) && (nom(r) + ' ' + r.message).toLowerCase().includes(q));
  $('etat').textContent = R.length ? l.length ? '' : 'Aucun résultat.' : 'Aucune réponse pour le moment.';
  $('liste').replaceChildren(...l.map(r => {
    const a = document.createElement('article'), h = el('h2', '', nom(r)); h.dir = 'auto';
    a.append(h, el('span', r.presence, r.presence === 'oui' ? `${r.nombre} personne${r.nombre > 1 ? 's' : ''}` : 'Absent'));
    if (r.message) { const p = el('p', '', r.message); p.dir = 'auto'; a.append(p); }
    const s = el('small', '', `Famille ${r.famille}${r.nombre ? ` · ${r.hommes} H, ${r.femmes} F, ${r.enfants} enf.` : ''} · ${new Date(r.date).toLocaleString('fr-FR', { dateStyle:'short', timeStyle:'short' })}`);
    if (vus.get(nom(r).toLowerCase()) > 1) s.append(document.createElement('br'), el('span', 'non', 'Nom en double : à vérifier'));
    const m = el('button', 'lien', 'Modifier'); m.onclick = () => fiche(r); a.append(s, m); return a;
  }));
}
$('q').oninput = $('fp').onchange = $('ff').onchange = rendre; $('actualiser').onclick = ouvre;
const cell = v => { v = String(v); if (/^\s*[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
$('csv').onclick = () => {
  const c = String.fromCharCode(65279) + [['Date','Prénom','Nom','Famille','Présence','Personnes','Hommes','Femmes','Enfants','Message'], ...R.map(r => [new Date(r.date).toLocaleString('fr-FR'), r.prenom, r.nom, r.famille, r.presence, r.nombre, r.hommes, r.femmes, r.enfants, r.message])].map(l => l.map(cell).join(';')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c], { type:'text/csv' })); a.download = 'reponses-mariage.csv'; a.click();
};
const CH = ['prenom','nom','famille','presence','hommes','femmes','enfants','message'];
function fiche(r){
  enCours = r; $('ficheTitre').textContent = r ? 'Modifier la réponse' : 'Ajouter une réponse'; $('errFiche').textContent = ''; $('supprimer').hidden = !r; $('supprimer').textContent = 'Supprimer'; delete $('supprimer').dataset.sur;
  const v = r ? { ...r, famille:r.famille.toLowerCase() } : { prenom:'', nom:'', famille:'ouaki', presence:'oui', hommes:0, femmes:0, enfants:0, message:'' };
  CH.forEach(k => $('r-' + k).value = v[k]); $('fiche').showModal();
}
$('ajouter').onclick = () => fiche(null); $('annuler').onclick = () => $('fiche').close();
async function agir(o, bouton){
  bouton.disabled = true; $('errFiche').textContent = '';
  try { const j = await api(o); R = j.reponses; rendre(); $('fiche').close(); } catch (x) { $('errFiche').textContent = dire(x) || MSG.occupe; }
  bouton.disabled = false;
}
$('okFiche').onclick = () => {
  const d = Object.fromEntries(CH.map(k => [k, $('r-' + k).value.trim()])); for (const k of ['hommes','femmes','enfants']) d[k] = Math.max(0, Math.min(20, parseInt(d[k], 10) || 0));
  if (!d.prenom || !d.nom) { $('errFiche').textContent = 'Le prénom et le nom sont obligatoires.'; return; }
  if (d.presence === 'oui' && !(d.hommes + d.femmes + d.enfants)) { $('errFiche').textContent = 'Indiquez combien de personnes viendront.'; return; }
  d.id = enCours ? enCours.id : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); d.langue = enCours ? enCours.langue : 'fr'; d.site = '';
  agir({ action:'enregistrer', id:enCours ? enCours.id : '', reponse:d }, $('okFiche'));
};
$('supprimer').onclick = e => { if (!e.target.dataset.sur) { e.target.dataset.sur = 1; e.target.textContent = 'Confirmer la suppression'; return; } agir({ action:'supprimer', id:enCours.id }, e.target); };

/* Textes du site */
const TX = { heroIntro:['Phrase d’accueil',250,2], date:['Date en grand',60,2], date2:['Date en petit',60,1], t1:['Heure de la Kabalat Panim',20,1], t2:['Heure de la ‘Houpa',20,1], lieu:['Nom de la salle',80,1], rsvpTitre:['Titre du formulaire',60,1], merciOuiTxt:['Merci (réponse oui)',250,2], merciNonTxt:['Merci (réponse non)',250,2], voeu:['Phrase de fin',200,2] };
for (const [l, titre] of [['fr','Textes en français'],['he','Textes en hébreu']]) {
  const f = document.createElement('fieldset'); f.append(el('legend', '', titre));
  for (const k in TX) { const [n, max, li] = TX[k], lab = el('label', '', n), i = document.createElement(li > 1 ? 'textarea' : 'input'); if (li > 1) i.rows = li; else i.type = 'text'; i.id = `x-${l}-${k}`; i.maxLength = max; i.dir = l === 'he' ? 'rtl' : 'ltr'; lab.htmlFor = i.id; f.append(lab, i); }
  $('champs').append(f);
}
function remplir(){
  for (const l of ['fr','he']) for (const k in TX) $(`x-${l}-${k}`).value = (G[l] && G[l][k]) || '';
  $('g-reponses').value = G.reponses || 'ouvert'; $('g-musique').value = G.musique || 'oui'; $('g-youtube').value = G.youtube ? 'https://youtu.be/' + G.youtube : ''; $('g-compte').value = G.compte || ''; $('g-adresse').value = G.adresse || '';
}
$('fsite').onsubmit = async e => {
  e.preventDefault(); const m = $('errSite'), b = $('enregistrer'); m.textContent = '';
  const y = $('g-youtube').value.trim(), id = y ? (y.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || y.match(/^([\w-]{11})$/) || [])[1] : '';
  if (y && !id) { m.textContent = 'Ce lien YouTube n’est pas reconnu.'; $('g-youtube').focus(); return; }
  const r = { fr:{}, he:{}, reponses:$('g-reponses').value, musique:$('g-musique').value, youtube:id, compte:$('g-compte').value.slice(0, 16), adresse:$('g-adresse').value.trim() };
  for (const l of ['fr','he']) for (const k in TX) r[l][k] = $(`x-${l}-${k}`).value.trim();
  b.disabled = true; b.textContent = 'Enregistrement…';
  try { G = (await api({ action:'reglages', reglages:r })).reglages; remplir(); b.textContent = 'C’est enregistré ✓'; } catch (x) { m.textContent = dire(x) || MSG.occupe; b.textContent = 'Enregistrer les changements'; }
  b.disabled = false; setTimeout(() => b.textContent = 'Enregistrer les changements', 3000);
};
/* Comptes */
function comptes(){
  $('quiSuisJe').textContent = `Vous êtes connecté avec ${moi}.`; $('ajoutCompte').hidden = !CPT.length;
  $('lcomptes').replaceChildren(...CPT.map(c => {
    const d = el('div', 'cpt', ''), g = el('div', '', c.email); g.append(el('small', '', (c.principal ? 'Principal' : 'Ajouté') + (c.actif ? '' : ' · mot de passe pas encore créé'))); d.append(g);
    const b = document.createElement('div');
    if (c.email !== moi && !(c.principal && c.actif)) { const m = el('button', 'lien', c.actif ? 'Mot de passe' : 'Créer le mot de passe'); m.onclick = () => dialogue('mdp', c.email); b.append(m); }
    if (!c.principal && c.email !== moi) { const r = el('button', 'lien rouge', 'Retirer'); r.onclick = () => dialogue('retirer', c.email); b.append(r); }
    d.append(b); return d;
  }));
}
let quoi = null, qui = '';
function dialogue(q, email){
  quoi = q; qui = email || ''; const T = { moi:['Changer mon mot de passe','Vous devrez vous reconnecter sur vos autres appareils.','Enregistrer'], ajout:['Ajouter un e-mail','Cette personne verra et pourra modifier les réponses et le site. Elle ne pourra pas gérer les comptes.','Ajouter'], mdp:['Nouveau mot de passe', email,'Enregistrer'], retirer:['Retirer ce compte', email,'Retirer ce compte'] }[q];
  $('dcTitre').textContent = T[0]; $('dcAide').textContent = T[1]; $('dcOk').textContent = T[2]; $('dcMailBloc').hidden = q !== 'ajout'; $('dcNouvBloc').hidden = q === 'retirer'; $('errCompte').textContent = '';
  for (const i of ['dcMail','dcN1','dcN2','dcActuel']) $(i).value = ''; $('dcompte').showModal();
}
$('monMdp').onclick = () => dialogue('moi', moi); $('ajoutCompte').onclick = () => dialogue('ajout'); $('dcNon').onclick = () => $('dcompte').close(); $('fcompte').onsubmit = e => { e.preventDefault(); $('dcOk').click(); };
$('dcOk').onclick = async () => {
  const m = $('errCompte'), b = $('dcOk'), email = (quoi === 'ajout' ? $('dcMail').value : qui).trim().toLowerCase(), n = $('dcN1').value; m.textContent = '';
  if (quoi === 'ajout' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { m.textContent = 'Cet e-mail n’est pas valide.'; return; }
  if (quoi === 'ajout' && CPT.some(c => c.email === email && c.actif)) { m.textContent = 'Cet e-mail a déjà un compte.'; return; }
  if (quoi !== 'retirer' && n.length < 10) { m.textContent = 'Le mot de passe doit avoir 10 caractères au minimum.'; return; }
  if (quoi !== 'retirer' && n !== $('dcN2').value) { m.textContent = 'Les deux mots de passe sont différents.'; return; }
  if (!$('dcActuel').value) { m.textContent = 'Entrez votre mot de passe actuel.'; return; }
  b.disabled = true;
  try {
    const j = await api({ action:quoi === 'retirer' ? 'compte_retirer' : 'compte_definir', email, actuelle:await cle(moi, $('dcActuel').value), nouvelle:quoi === 'retirer' ? '' : await cle(email, n) });
    if (quoi === 'moi') { const c = await api({ action:'connexion', email:moi, cle:await cle(moi, n) }); jeton = c.jeton; st.set(jeton); } else CPT = j.comptes;
    comptes(); $('dcompte').close(); $('etatComptes').textContent = 'C’est enregistré ✓'; setTimeout(() => $('etatComptes').textContent = '', 4000);
  } catch (x) { m.textContent = dire(x) || MSG.occupe; }
  for (const i of ['dcN1','dcN2','dcActuel']) $(i).value = ''; b.disabled = false;
};

if (jeton) ouvre();
})();
