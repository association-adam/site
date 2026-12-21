// Aperçu « comme sur le site » des pages libres, affiché à droite de l'éditeur.
(function () {
  if (!window.CMS) return;
  CMS.registerPreviewStyle('/admin/apercu.css');
  var e = h;
  function img(entry, getAsset, champ) {
    var v = entry.getIn(['data'].concat(champ));
    return v ? getAsset(v).toString() : null;
  }
  function paragraphes(t) {
    return (t || '').split(/\n\s*\n/).filter(function (x) { return x.trim(); }).map(function (x, i) { return e('p', { key: i }, x); });
  }
  function dateFr(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(v || '');
    if (!m) return null;
    var mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return Number(m[3]) + ' ' + mois[Number(m[2]) - 1] + ' ' + m[1] + (m[4] && m[4] + m[5] !== '0000' ? ', ' + m[4] + 'h' + m[5] : '');
  }
  var Apercu = createClass({
    render: function () {
      var entry = this.props.entry, getAsset = this.props.getAsset, widgetFor = this.props.widgetFor;
      var d = function (k) { return entry.getIn(['data', k]); };
      var modele = d('modele');
      var fond = img(entry, getAsset, ['image']);
      var enLigne = !!d('publiee');
      var enfants = [];
      // Bandeau de titre
      enfants.push(e('header', { className: 'ap-bandeau', key: 'b' },
        fond && modele !== 'article' ? e('img', { className: 'fond', src: fond }) : null,
        e('span', { className: 'ap-statut' + (enLigne ? '' : ' brouillon') }, enLigne ? 'Sera publiée' : 'Brouillon : invisible sur le site'),
        e('h1', null, d('titre') || 'Titre de la page'),
        d('intro') ? e('p', null, d('intro')) : null,
        modele === 'evenement' && (d('lieu') || d('date')) ? e('p', { className: 'ap-infos' }, [dateFr(d('date')), d('lieu')].filter(Boolean).join(' · ')) : null,
        modele === 'evenement' && d('bouton_lien') ? e('a', { className: 'ap-bouton' }, d('bouton_texte') || "S'inscrire") : null
      ));
      // Texte principal
      enfants.push(e('div', { className: 'ap-corps', key: 'c' },
        modele === 'article' && fond ? e('img', { src: fond }) : null,
        widgetFor('body')
      ));
      // Blocs propres à chaque modèle
      var liste = function (champ) { return (entry.getIn(['data', champ]) || { toArray: function () { return []; } }).toArray(); };
      if (modele === 'presentation') {
        liste('sections').forEach(function (s, i) {
          var im = s.get('image');
          enfants.push(e('section', { className: 'ap-bloc', key: 's' + i },
            e('div', null, s.get('titre') ? e('h2', null, s.get('titre')) : null, paragraphes(s.get('texte'))),
            im ? e('img', { src: getAsset(im).toString() }) : e('p', { className: 'ap-vide' }, 'Pas de photo')));
        });
      }
      if (modele === 'cartes') {
        enfants.push(e('div', { className: 'ap-grille', key: 'g' }, liste('cartes').map(function (c, i) {
          var im = c.get('image');
          return e('article', { className: 'ap-carte', key: i }, im ? e('img', { src: getAsset(im).toString() }) : null,
            e('div', null, e('h3', null, c.get('titre')), paragraphes(c.get('texte'))));
        })));
      }
      if (modele === 'galerie') {
        enfants.push(e('div', { className: 'ap-photos', key: 'p' }, liste('photos').map(function (p, i) {
          return p.get('image') ? e('img', { key: i, src: getAsset(p.get('image')).toString() }) : null;
        })));
      }
      return e('div', null, enfants);
    },
  });
  ['article', 'presentation', 'cartes', 'galerie', 'evenement'].forEach(function (m) {
    CMS.registerPreviewTemplate('page_' + m, Apercu);
  });
})();
