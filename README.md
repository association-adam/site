# Site de l'Académie de droit (Aix-Marseille Université)

Site statique construit avec [Astro](https://astro.build), édité par le bureau via
[Decap CMS](https://decapcms.org) (interface web sur `/admin/`) et hébergé gratuitement sur Netlify.

- **Pour le bureau** (publier, modifier, passation annuelle) : voir [GUIDE-BUREAU.md](GUIDE-BUREAU.md).
- **Pour la personne technique** : ce fichier.

## Comment ça marche

```
Bureau ──(/admin/)──> Decap CMS ──(commit)──> GitHub ──(build auto)──> Netlify ──> site en ligne
```

Chaque publication dans l'admin crée un commit sur `main` ; Netlify reconstruit le site en ~1 minute.
Aucune base de données, aucun serveur à maintenir.

## Arborescence

| Dossier | Contenu |
|---|---|
| `src/content/evenements/` | Agenda (un fichier Markdown par événement) |
| `src/content/actualites/` | Articles |
| `src/content/membres/`, `src/content/poles/` | Page « Le bureau » |
| `src/content/partenaires/` | Partenaires |
| `src/content/documents/` | Documents utiles (fichiers dans `public/uploads/documents/`) |
| `src/content/faq/` | Questions fréquentes |
| `src/content/pages-libres/` | Pages libres créées par le bureau (5 modèles, rendu par `src/pages/[page].astro`) |
| `src/content/pages/academie.md` | Texte de la page « L'Académie » |
| `src/data/reglages.json` | Nom, accroche, e-mail, adresse, réseaux sociaux |
| `src/content.config.ts` | Schéma des contenus (doit rester aligné avec `public/admin/config.yml`) |
| `public/admin/` | Interface d'administration (Decap CMS) |
| `public/uploads/` | Images et fichiers déposés depuis l'admin |
| `src/styles/global.css` | Couleurs et typographie (variables en haut du fichier) |

## Développement local

```bash
npm install
npm run dev          # site sur http://localhost:4321
npm run cms          # (autre terminal) admin locale sur http://localhost:4321/admin/index.html
npm run build        # génère dist/
```

`local_backend: true` dans `public/admin/config.yml` permet d'utiliser l'admin en local
sans connexion GitHub (les modifications sont écrites directement dans les fichiers).

## Mise en ligne (à faire une fois)

Les membres du bureau se connectent avec **e-mail + mot de passe** (Netlify Identity + Git Gateway) :
aucun compte GitHub n'est nécessaire de leur côté.

1. **Dépôt GitHub** : idéalement dans une *organisation GitHub de l'association* (gratuite),
   pour que le site ne dépende pas d'un compte personnel. Seule la personne technique y a accès.
2. **Netlify** : créer le compte avec l'**adresse e-mail de l'association** (pas une adresse
   personnelle), puis *Add new project → Import from Git* → choisir le dépôt.
   Les réglages de build sont lus dans `netlify.toml`.
3. **Identity** : *Project configuration → Identity → Enable Identity*, puis :
   - *Registration preferences* → **Invite only** (personne ne peut s'inscrire seul) ;
   - *Services → Git Gateway* → **Enable Git Gateway** ;
   - *Emails* : la personnalisation des modèles est réservée à l'offre Pro de Netlify (constaté
     en décembre 2026). Sur l'offre gratuite, les e-mails partent en anglais ; le guide du bureau
     l'explique. Les modèles en français restent prêts dans `public/emails/` (invitation,
     confirmation, récupération, changement d'e-mail) si l'asso passe un jour en Pro.
4. **Inviter le bureau** : *Identity → Invite users* → saisir les adresses e-mail. Chaque membre
   reçoit un e-mail (en anglais, voir ci-dessus), choisit son mot de passe et arrive directement dans `/admin/`.
5. **Formulaire de contact** : *Forms* → activer la détection. Netlify ne repère le formulaire
   qu'au **déploiement suivant** : publier une modification (ou relancer un déploiement), puis
   *Forms* → *Form notifications* → *Email notification* vers l'adresse de l'association.
6. Adresse actuelle : `academie-droit-amu.netlify.app`. En cas de nom de domaine, la remplacer dans
   `public/admin/config.yml` (`site_url`, `display_url`) et `astro.config.mjs` (`site`).
7. (Facultatif) **Nom de domaine** : *Domain management* sur Netlify.
8. **Passation** : remettre au bureau les identifiants du compte Netlify (adresse de l'asso).
   C'est le seul compte qu'il aura à conserver ; il sert uniquement à inviter ou retirer des membres.

> Plan B si Git Gateway venait à disparaître : [DecapBridge](https://decapbridge.com) offre le même
> fonctionnement (invitation par e-mail, mot de passe) ; seul le bloc `backend` de
> `public/admin/config.yml` change, le site et le guide du bureau restent identiques.

## Pages libres

Le bureau crée de nouvelles pages depuis l'admin, à partir de 5 modèles (article, présentation
avec photos, cartes, galerie, événement / campagne). Dans `public/admin/config.yml`, chaque modèle
est une collection filtrée sur le champ `modele`, toutes rangées dans `src/content/pages-libres/`.
Le champ `publiee` gère brouillon / en ligne, `menu` l'emplacement dans la navigation
(`src/components/Entete.astro`). L'aperçu dans l'admin est fourni par `public/admin/apercu.js`.
Pour ajouter un modèle : une collection dans `config.yml`, une valeur dans l'`enum` de
`src/content.config.ts` et un bloc de mise en page dans `src/pages/[page].astro`.

## Confidentialité

Le site est public (aucun compte visiteur, aucune base de données). Il ne doit donc contenir
aucune donnée personnelle non consentie. Garde-fous en place :
- l'espace d'édition est protégé (connexion sur invitation) et les **brouillons** ne sont pas publiés ;
- le dépôt GitHub doit être **privé** (il contient les brouillons) ;
- aucune liste de personnes (membres, cotisants, contacts) n'est publiée : ce type de fichier
  reste hors du site, et le site n'y fait aucune référence ;
- les documents marqués « accès réservé » pointent vers le Drive de l'association en accès limité ;
- `/uploads/documents/` et `/admin/` sont exclus des moteurs de recherche (`robots.txt`,
  en-tête `X-Robots-Tag`), ce qui n'empêche pas d'y accéder avec le lien exact ;
- les messages du formulaire de contact restent privés dans Netlify.

## Personnaliser

- **Logo et bandeau** : déclinaisons dans `public/images/` (logo rond détouré, bandeau doré pour
  fond sombre, emblème en filigrane, image de partage `og.jpg`, icônes).
- **Couleurs et typographies** : variables en tête de `src/styles/global.css`
  (bordeaux et or repris du logo, Cormorant Garamond pour les titres, Inter pour le texte).
- **Icônes** : [Lucide](https://lucide.dev) via `@lucide/astro` (import par icône,
  ex. `import MapPin from '@lucide/astro/icons/map-pin'`).
- **Animations** : apparition au défilement (`data-reveal`), compteurs, carrousel, défilement des
  partenaires et transitions entre pages (CSS `@view-transition`). Toutes sont désactivées si
  le visiteur a choisi « réduire les animations » dans son système.
- **Ajouter un champ** : l'ajouter dans `src/content.config.ts` **et** dans `public/admin/config.yml`,
  puis l'afficher dans la page concernée (`src/pages/`).

## Notes techniques

- Les dates/heures d'événements sont saisies en heure de Paris et stockées sans fuseau ;
  elles sont lues « telles quelles » (voir `src/content.config.ts`).
- Le site étant statique, un petit script (`src/components/TriEvenements.astro`) bascule
  côté navigateur les événements terminés dans « Passés », sans attendre une reconstruction.
- Astro 7.4 (version figée dans `package.json`), Node 22.23.4 ou plus récent.
- Le script d'installation de `sharp` est volontairement refusé (`allowScripts` dans `package.json`) : le site n'utilise pas l'optimisation d'images d'Astro et `sharp` fonctionne avec ses binaires précompilés.
