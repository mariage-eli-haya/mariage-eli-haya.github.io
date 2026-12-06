(() => {
'use strict';
const $ = id => document.getElementById(id), API = window.CONFIG.endpoint;
const st = { get(){ try { return localStorage.getItem('jeton'); } catch { return null; } }, set(v){ try { v ? localStorage.setItem('jeton', v) : localStorage.removeItem('jeton'); } catch {} } };
let jeton = st.get(), R = [], G = {}, moi = '', CPT = [], filtre = '';
const MSG = { identifiants:'E-mail ou mot de passe incorrect.', bloque:'Trop d’essais. Réessayez dans 15 minutes.', occupe:'Le serveur est occupé, réessayez.', invalide:'Vérifiez les champs : ils ne sont pas acceptés.', actuel:'Votre mot de passe actuel est incorrect.', interdit:'Vous ne pouvez pas modifier ce compte.', absent:'Cette réponse n’existe plus.', reseau:'Connexion impossible. Vérifiez internet et réessayez.', session:'Reconnectez-vous.' };
const dire = e => MSG[e.message] || (e.direct ? e.message : MSG.occupe), stopper = m => { const e = new Error(m); e.direct = true; throw e; };
async function api(o){
  let j; const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
  try { j = await (await fetch(API, { method:'POST', body:JSON.stringify({ ...o, jeton }), credentials:'omit', referrerPolicy:'no-referrer', signal:c.signal })).json(); } catch { throw new Error('reseau'); } finally { clearTimeout(t); }
  if (!j.ok) { if (j.erreur === 'session') porte(); throw new Error(j.erreur || 'occupe'); }
  return j;
}
async function cle(email, mdp){
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(mdp), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name:'PBKDF2', hash:'SHA-256', salt:e.encode('mariage-eli-haya|' + email.trim().toLowerCase()), iterations:310000 }, k, 256);
  return Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
}
const el = (t, c, x, ...enf) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.append(...enf); return e; };
function toast(x){ const t = $('toast'); t.textContent = x; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); }

/* Connexion */
function porte(){ jeton = null; st.set(null); R = []; CPT = []; G = {}; for (const i of ['liste','messages','lcomptes','reglages']) $(i).textContent = ''; if ($('feuille').open) $('feuille').close(); $('app').hidden = true; $('porte').hidden = false; }
$('voir').onchange = e => $('mdp').type = e.target.checked ? 'text' : 'password';
$('connexion').onsubmit = async e => {
  e.preventDefault(); const b = $('entrer'); $('errPorte').textContent = '';
  if (!$('email').value.trim() || !$('mdp').value) { $('errPorte').textContent = 'Entrez votre e-mail et votre mot de passe.'; return; }
  b.disabled = true; b.textContent = 'Connexion…';
  try { const j = await api({ action:'connexion', email:$('email').value.trim(), cle:await cle($('email').value, $('mdp').value) }); jeton = j.jeton; st.set(jeton); $('mdp').value = ''; vue('accueil'); await charge(); } catch (x) { $('errPorte').textContent = dire(x); }
  b.disabled = false; b.textContent = 'Se connecter';
};
async function charge(){
  $('porte').hidden = true; $('app').hidden = false; $('alerte').textContent = '';
  try { const j = await api({ action:'tout' }); R = j.reponses; G = j.reglages; moi = j.moi; CPT = j.comptes; tout(); } catch (x) { if (jeton) $('alerte').textContent = dire(x); }
}
function tout(){ accueil(); invites(); site(); comptes(); }
function vue(v){ document.querySelectorAll('[data-page]').forEach(s => s.hidden = s.dataset.page !== v); document.querySelectorAll('[data-vue]').forEach(b => b.dataset.vue === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); scrollTo(0, 0); }
document.querySelectorAll('[data-vue]').forEach(b => b.onclick = () => { vue(b.dataset.vue); if (b.dataset.vue !== 'compte') charge(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && jeton && !$('feuille').open) charge(); });

/* Résumé */
const nom = r => (r.prenom + ' ' + r.nom).trim(), somme = (k, f = () => true) => R.filter(f).reduce((a, r) => a + r[k], 0), pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
function doubles(){ const v = new Map(); R.forEach(r => v.set(nom(r).toLowerCase(), (v.get(nom(r).toLowerCase()) || 0) + 1)); return R.filter(r => v.get(nom(r).toLowerCase()) > 1); }
function accueil(){
  const n = somme('nombre'), o = somme('nombre', r => r.famille === 'Ouaki'), c = somme('nombre', r => r.famille === 'Chiche'), d = doubles().length;
  $('nTotal').textContent = n; $('nTotalTxt').textContent = n > 1 ? 'personnes attendues' : 'personne attendue'; $('nH').textContent = somme('hommes'); $('nF').textContent = somme('femmes'); $('nE').textContent = somme('enfants');
  $('nO').textContent = pl(o, 'personne'); $('nC').textContent = pl(c, 'personne'); $('jO').style.width = (n ? o / n * 100 : 0) + '%'; $('jC').style.width = (n ? c / n * 100 : 0) + '%';
  $('nOui').textContent = pl(R.filter(r => r.presence === 'oui').length, 'réponse'); $('nNon').textContent = pl(R.filter(r => r.presence === 'non').length, 'réponse'); $('ligneDouble').hidden = !d; $('nDouble').textContent = d;
  const m = R.filter(r => r.message).slice(0, 5);
  $('messages').replaceChildren(...(m.length ? m.map(r => { const b = el('b', '', nom(r)), p = el('p', '', r.message); b.dir = p.dir = 'auto'; return el('div', '', null, b, p); }) : [el('div', 'vide', 'Aucun message pour le moment.')]));
}
document.querySelectorAll('[data-filtre]').forEach(b => b.onclick = () => { filtre = b.dataset.filtre; $('q').value = ''; invites(); vue('invites'); });

/* Invités */
const FILTRES = { '':'Tous', oui:'Viennent', non:'Ne viennent pas', Ouaki:'Famille Ouaki', Chiche:'Famille Chiche', double:'En double' };
function invites(){
  const dd = doubles(); if (filtre === 'double' && !dd.length) filtre = '';
  $('puces').replaceChildren(...Object.entries(FILTRES).filter(([k]) => k !== 'double' || dd.length).map(([k, x]) => { const b = el('button', '', x); b.setAttribute('aria-pressed', filtre === k); b.onclick = () => { filtre = k; invites(); }; return b; }));
  const q = $('q').value.trim().toLowerCase(), l = R.filter(r => (filtre === '' || r.presence === filtre || r.famille === filtre || (filtre === 'double' && dd.includes(r))) && nom(r).toLowerCase().includes(q));
  $('compteur').textContent = `${pl(l.length, 'réponse')}, ${pl(l.reduce((a, r) => a + r.nombre, 0), 'personne')}`;
  $('liste').replaceChildren(...(l.length ? l.map(r => {
    const t = el('span', '', null, el('bdi', '', nom(r))); t.append(el('small', '', `Famille ${r.famille}` + (r.message ? ' · a laissé un message' : '')));
    const b = el('button', '', null, t, el('span', 'badge' + (r.presence === 'non' ? ' non' : ''), r.presence === 'oui' ? r.nombre : 'Non')); b.setAttribute('aria-label', `${nom(r)}, ${r.presence === 'oui' ? pl(r.nombre, 'personne') : 'ne vient pas'}`); b.onclick = () => fiche(r); return b;
  }) : [el('div', 'vide-ligne', R.length ? 'Aucun résultat' : 'Aucune réponse pour le moment')]));
}
$('q').oninput = invites; $('ajouter').onclick = () => fiche(null);
const cell = v => { v = String(v); if (/^\s*[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
$('csv').onclick = () => {
  const oui = R.filter(r => r.presence === 'oui'), fam = f => somme('nombre', r => r.famille === f);
  const totaux = [['TOTAL DES PERSONNES', somme('nombre')], [], ['Hommes', somme('hommes')], ['Femmes', somme('femmes')], ['Enfants', somme('enfants')], [], ['Famille Ouaki', fam('Ouaki')], ['Famille Chiche', fam('Chiche')], [], ['Réponses oui', oui.length], ['Réponses non', R.length - oui.length], [], []];
  const liste = [['Date','Prénom','Nom','Famille','Présence','Personnes','Hommes','Femmes','Enfants','Message'], ...R.map(r => [new Date(r.date).toLocaleString('fr-FR'), r.prenom, r.nom, r.famille, r.presence === 'oui' ? 'Oui' : 'Non', r.nombre, r.hommes, r.femmes, r.enfants, r.message])];
  const c = String.fromCharCode(65279) + [...totaux, ...liste].map(l => l.map(cell).join(';')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c], { type:'text/csv' })); a.download = 'reponses-mariage.csv'; a.click();
};

/* Feuille : un seul sujet à la fois */
let valider = null;
function champ(id, label, o = {}){
  const i = document.createElement(o.lignes ? 'textarea' : 'input'); i.id = id; if (o.lignes) i.rows = o.lignes; else i.type = o.type || 'text'; if (o.max) i.maxLength = o.max; if (o.dir) i.dir = o.dir; if (o.auto) i.autocomplete = o.auto; if (o.min != null) { i.min = o.min; i.max = 20; i.inputMode = 'numeric'; } i.value = o.val == null ? '' : o.val; if (o.ph) i.placeholder = o.ph;
  const l = el('label', '', label); l.htmlFor = id; return el('div', '', null, l, i);
}
function choix(nomR, label, options, val){ const g = el('div', 'deuxchoix', null, ...options.map(([v, x]) => { const i = document.createElement('input'); i.type = 'radio'; i.name = nomR; i.value = v; i.checked = v === val; return el('label', '', null, i, el('span', '', x)); })); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', label); return el('div', '', null, el('label', '', label), g); }
const coche = n => $('ff').elements[n].value;
function feuille(titre, ok, corps, action, bas = []){ $('ffTitre').textContent = titre; $('ffOk').textContent = ok; $('ffCorps').replaceChildren(...corps); $('ffBas').replaceChildren(...bas); $('ffErr').textContent = ''; valider = action; $('feuille').showModal(); $('feuille').scrollTop = 0; }
$('ffNon').onclick = () => $('feuille').close(); $('feuille').onclick = e => { if (e.target === $('feuille')) $('feuille').close(); };
async function lancer(f){ $('ffErr').textContent = ''; $('ffOk').disabled = true; const t = $('ffOk').textContent; $('ffOk').textContent = '…'; try { await f(); $('feuille').close(); toast('C’est enregistré'); } catch (x) { $('ffErr').textContent = dire(x); $('ffErr').scrollIntoView({ block:'nearest' }); } $('ffOk').disabled = false; $('ffOk').textContent = t; }
$('ff').onsubmit = e => { e.preventDefault(); if (valider) lancer(valider); };

function fiche(r){
  const v = r || { prenom:'', nom:'', famille:'Ouaki', presence:'oui', hommes:0, femmes:0, enfants:0, message:'' }, corps = [];
  if (r) corps.push(el('p', 'aide', 'Répondu le ' + new Date(r.date).toLocaleString('fr-FR', { dateStyle:'long', timeStyle:'short' })));
  const n3 = el('div', 'col3', null, champ('f-hommes', 'Hommes', { type:'number', min:0, val:v.hommes }), champ('f-femmes', 'Femmes', { type:'number', min:0, val:v.femmes }), champ('f-enfants', 'Enfants', { type:'number', min:0, val:v.enfants }));
  const pres = choix('presence', 'Présence', [['oui','Vient'],['non','Ne vient pas']], v.presence); pres.onchange = () => n3.hidden = coche('presence') === 'non'; n3.hidden = v.presence === 'non';
  corps.push(champ('f-prenom', 'Prénom', { max:50, val:v.prenom }), champ('f-nom', 'Nom', { max:50, val:v.nom }), choix('famille', 'Famille', [['ouaki','Ouaki'],['chiche','Chiche']], v.famille.toLowerCase()), pres, n3, champ('f-message', 'Message', { lignes:3, max:1000, val:v.message }));
  for (const c of corps) { const i = c.querySelector && c.querySelector('#f-prenom,#f-nom,#f-message'); if (i) i.dir = 'auto'; }
  const bas = [];
  if (r) { const s = el('button', 'bouton rouge', 'Supprimer cette réponse'); s.type = 'button'; s.onclick = () => { if (!s.dataset.sur) { s.dataset.sur = 1; s.textContent = 'Toucher encore pour confirmer'; return; } lancer(async () => { R = (await api({ action:'supprimer', id:r.id })).reponses; tout(); }); }; bas.push(s); }
  feuille(r ? nom(r) : 'Nouvel invité', r ? 'Enregistrer' : 'Ajouter', corps, async () => {
    const d = { prenom:$('f-prenom').value.trim(), nom:$('f-nom').value.trim(), famille:coche('famille'), presence:coche('presence'), message:$('f-message').value.trim(), langue:r ? r.langue : 'fr', site:'' };
    for (const k of ['hommes','femmes','enfants']) d[k] = Math.max(0, Math.min(20, parseInt($('f-' + k).value, 10) || 0));
    if (!d.prenom || !d.nom) stopper('Le prénom et le nom sont obligatoires.');
    if (d.presence === 'oui' && !(d.hommes + d.femmes + d.enfants)) stopper('Indiquez combien de personnes viennent.');
    d.id = r ? r.id : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
    R = (await api({ action:'enregistrer', id:r ? r.id : '', reponse:d })).reponses; tout();
  }, bas);
}

/* Site */
const BASE = { fr:{ heroIntro:'Les familles Ouaki et Chiche remercient Hachem d’avoir la joie de vous inviter au mariage de leurs petits-enfants et enfants', date:'Mardi 19 janvier 2027', date2:'11 Chevat 5787', t1:'17h30', t2:'18h30', lieu:'Salons Factory 58', rsvpTitre:'Confirmez votre présence', merciOuiTxt:'Votre présence est bien notée. Nous avons hâte de partager ce jour avec vous.', merciNonTxt:'Vous serez avec nous par la pensée.', voeu:'Dans l’espoir de la venue imminente de Machia’h Tsidkenou !' },
 he:{ heroIntro:'בשמחה רבה הננו מזמינים אתכם לחתונת', date:'י״א שבט ה׳תשפ״ז\n19 בינואר 2027', date2:'', t1:'17:30', t2:'18:30', lieu:'אולמי פקטורי 58', rsvpTitre:'בואו לשמוח איתנו!', merciOuiTxt:'הגעתכם נרשמה. אנו מצפים לשמוח יחד אתכם.', merciNonTxt:'תהיו איתנו בלב.', voeu:'בתקווה לביאת משיח צדקנו בקרוב ממש!' } };
const ADR = '12 rue Gutenberg, 93000 Bobigny', QUAND = '2027-01-19T17:30', MAX = { heroIntro:250, date:60, date2:60, t1:20, t2:20, lieu:80, rsvpTitre:60, merciOuiTxt:250, merciNonTxt:250, voeu:200 };
const txt = (l, k) => (G[l] && G[l][k]) || BASE[l][k];
const duo = (k, label, lignes) => ['fr','he'].map(l => champ(`x-${l}-${k}`, `${label} (${l === 'fr' ? 'français' : 'hébreu'})`, { val:txt(l, k), max:MAX[k], lignes, dir:l === 'he' ? 'rtl' : 'ltr' }));
const SUJETS = [
  ['Date et horaires', () => `${txt('fr', 'date')}, ${txt('fr', 't1')}`, () => [champ('s-compte', 'Jour et heure (compte à rebours et agenda)', { type:'datetime-local', val:G.compte || QUAND }), ...duo('date', 'Date affichée', 2), champ('x-fr-date2', 'Date hébraïque, en petit (français)', { val:txt('fr', 'date2'), max:60 }), ...duo('t1', 'Heure de la Kabalat Panim'), ...duo('t2', 'Heure de la ‘Houpa')]],
  ['Lieu', () => `${txt('fr', 'lieu')}, ${G.adresse || ADR}`, () => [...duo('lieu', 'Nom de la salle'), champ('s-adresse', 'Adresse', { val:G.adresse || ADR, max:120 }), el('p', 'aide', 'Waze et Maps suivent cette adresse.')]],
  ['Phrase d’accueil', () => txt('fr', 'heroIntro'), () => duo('heroIntro', 'Phrase', 3)],
  ['Titre du formulaire', () => txt('fr', 'rsvpTitre'), () => duo('rsvpTitre', 'Titre')],
  ['Remerciements', () => txt('fr', 'merciOuiTxt'), () => [...duo('merciOuiTxt', 'Si la personne vient', 3), ...duo('merciNonTxt', 'Si elle ne vient pas', 2)]],
  ['Phrase de fin', () => txt('fr', 'voeu'), () => duo('voeu', 'Phrase', 2)]
];
function site(){
  $('g-reponses').checked = G.reponses !== 'ferme'; $('g-musique').checked = G.musique !== 'non';
  $('reglages').replaceChildren(...SUJETS.map(([t, apercu, corps]) => { const b = el('button', '', null, el('span', '', t, el('small', 'coupe', apercu().replace(/\n/g, ', ')))); b.onclick = () => feuille(t, 'Enregistrer', corps(), () => garder(lire())); return b; }));
}
function lire(){
  const r = JSON.parse(JSON.stringify({ fr:{}, he:{}, ...G }));
  for (const l of ['fr','he']) for (const k in MAX) { const i = $(`x-${l}-${k}`); if (i) { const v = i.value.trim(); if (v && v !== BASE[l][k]) r[l][k] = v; else delete r[l][k]; } }
  if ($('s-adresse')) { const v = $('s-adresse').value.trim(); r.adresse = v === ADR ? '' : v; }
  if ($('s-compte')) { const v = $('s-compte').value.slice(0, 16); r.compte = v === QUAND ? '' : v; }
  return r;
}
async function garder(r){ G = (await api({ action:'reglages', reglages:r })).reglages; site(); }
for (const [id, k, off, on] of [['g-reponses','reponses','ferme','ouvert'],['g-musique','musique','non','oui']]) $(id).onchange = async e => { const i = e.target; i.disabled = true; try { await garder({ ...G, [k]:i.checked ? on : off }); toast('C’est enregistré'); } catch (x) { i.checked = !i.checked; $('alerte').textContent = dire(x); } i.disabled = false; };

/* Compte */
function comptes(){
  $('moi').textContent = moi; $('blocComptes').hidden = !CPT.length;
  $('lcomptes').replaceChildren(...CPT.map(c => {
    const etat = c.email === moi ? 'Vous' : !c.actif ? 'Mot de passe à créer' : c.principal ? 'Principal' : 'Accès ajouté', fixe = c.email === moi || (c.principal && c.actif), b = el(fixe ? 'div' : 'button', '', null, el('span', '', c.email, el('small', '', etat)));
    if (!fixe) b.onclick = () => motDePasse(c); return b;
  }));
}
const aide = x => el('p', 'aide', x), nouveaux = () => [champ('m1', 'Nouveau mot de passe', { type:'password', auto:'new-password' }), champ('m2', 'Répétez-le', { type:'password', auto:'new-password' }), aide('10 caractères au minimum.')], actuel = () => champ('m0', 'Votre mot de passe actuel, pour confirmer', { type:'password', auto:'current-password' });
async function definir(email){
  const n = $('m1').value; if (n.length < 10) stopper('Le mot de passe doit avoir 10 caractères au minimum.'); if (n !== $('m2').value) stopper('Les deux mots de passe sont différents.'); if (!$('m0').value) stopper('Entrez votre mot de passe actuel.');
  return { n, j:await api({ action:'compte_definir', email, actuelle:await cle(moi, $('m0').value), nouvelle:await cle(email, n) }) };
}
$('monMdp').onclick = () => feuille('Mon mot de passe', 'Enregistrer', [...nouveaux(), actuel(), aide('Vos autres appareils devront se reconnecter.')], async () => { const { n } = await definir(moi), c = await api({ action:'connexion', email:moi, cle:await cle(moi, n) }); jeton = c.jeton; st.set(jeton); });
$('ajoutCompte').onclick = () => feuille('Donner l’accès', 'Ajouter', [champ('mm', 'E-mail', { type:'email', auto:'off' }), ...nouveaux(), actuel(), aide('Cette personne pourra voir et modifier les réponses et le site, mais pas gérer les accès.')], async () => {
  const email = $('mm').value.trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) stopper('Cet e-mail n’est pas valide.'); if (CPT.some(c => c.email === email && c.actif)) stopper('Cet e-mail a déjà un accès.');
  CPT = (await definir(email)).j.comptes; comptes();
});
function motDePasse(c){
  const bas = [];
  if (!c.principal) { const s = el('button', 'bouton rouge', 'Retirer l’accès'); s.type = 'button'; s.onclick = () => { if (!$('m0').value) { $('ffErr').textContent = 'Entrez d’abord votre mot de passe actuel.'; return; } if (!s.dataset.sur) { s.dataset.sur = 1; s.textContent = 'Toucher encore pour confirmer'; return; } lancer(async () => { CPT = (await api({ action:'compte_retirer', email:c.email, actuelle:await cle(moi, $('m0').value) })).comptes; comptes(); }); }; bas.push(s); }
  feuille(c.actif ? 'Changer son mot de passe' : 'Créer son mot de passe', 'Enregistrer', [aide(c.email), ...nouveaux(), actuel()], async () => { CPT = (await definir(c.email)).j.comptes; comptes(); }, bas);
}
$('sortir').onclick = async () => { try { await api({ action:'deconnexion' }); } catch {} porte(); };

vue('accueil'); if (jeton) charge();
})();
