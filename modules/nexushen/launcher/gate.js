/* NEXUSHEN local entry gate. Does not contain an exploit or load a payload. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else { root.NexusHenGate = api; }
}(typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  /* 2026-12-12 : kernel panic sur 14.02. Le bouton public est ferme ; seul le
     poste d'essai (essai.html) peut armer un lancement. Il choisit en plus un
     payload parmi ceux de cette liste ; l'adresse exacte et le nom du fichier
     arme doivent correspondre, sinon la porte refuse. */
  var PAYLOADS = ['nexushen.bin', 'nexushen-v1.bin', 'nexushen-v2.bin', 'nexushen-v3.bin', 'nexushen-v4.bin'];
  var HEAD = '?afterglow=run&mode=goldhen&payload=';
  var TAIL = '&log=1&nexus=0.5.2';
  var ARM_KEY = 'nexushen.hen.local.intent.v1';
  var LOCKED = true;
  var LOCK_MESSAGE = 'Lancement désactivé : ce payload provoque un kernel panic sur PS4 14.02. Utilise le poste d\'essai de la fiche du payload.';

  function queryFor(name) { return HEAD + name + TAIL; }

  var QUERY = queryFor(PAYLOADS[0]);

  function firmware(ua) {
    var m = String(ua || '').match(/PlayStation 4[ /]([\d.]+)/i);
    return m ? m[1] : '';
  }

  function check(c) {
    var test = !!(c.intent && c.intent.test === true);
    if (LOCKED && !test) { return LOCK_MESSAGE; }
    if (c.protocol !== 'http:' && c.protocol !== 'https:') { return 'Ouvre cette page depuis le site NEXUSHEN en HTTP ou HTTPS.'; }
    if (firmware(c.userAgent) !== '14.02') { return 'Le lancement de ce payload est réservé au navigateur de la PS4 en 14.02.'; }
    if (!c.topLevel) { return 'Ouvre la page NEXUSHEN directement dans le navigateur.'; }
    var payload = '', i;
    for (i = 0; i < PAYLOADS.length; i++) {
      if (c.search === queryFor(PAYLOADS[i])) { payload = PAYLOADS[i]; break; }
    }
    if (!payload) { return 'Adresse de lancement différente de celle du module. Reviens à la page NEXUSHEN.'; }
    var a = c.intent, age = a && c.now - a.createdAt;
    if (!a || a.version !== 1 || a.firmware !== '14.02' || a.payload !== payload
        || typeof a.createdAt !== 'number' || !isFinite(age) || age < 0 || age > 120000) {
      return "Le lancement n'est pas armé, ou a expiré. Reviens à la page NEXUSHEN et utilise son bouton.";
    }
    try {
      var ref = new URL(c.referrer), here = new URL(c.href);
      var folder = here.pathname.replace(/[^/]*$/, '');
      var allowed = test ? [folder + 'essai.html'] : [folder + 'index.html', folder];
      if (ref.origin !== here.origin || allowed.indexOf(ref.pathname) === -1) {
        return test ? "Un essai doit partir de la page essai.html de ce site."
          : 'Le lancement doit venir de la page NEXUSHEN de ce site.';
      }
    } catch (e) { return "Le navigateur n'a pas transmis la page de départ. Reviens à la page NEXUSHEN."; }
    return '';
  }

  return {query: QUERY, queryFor: queryFor, payloads: PAYLOADS, armKey: ARM_KEY, firmware: firmware,
    check: check, locked: LOCKED, lockMessage: LOCK_MESSAGE, testPage: 'essai.html'};
}));
