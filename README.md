# RUMITRACK

Application de démonstration autonome pour le suivi d'un élevage bovin, ovin et caprin.

## Démo

[Ouvrir la démo RUMITRACK](./index.html)

Après publication sur un hébergement statique, ce lien relatif ouvre la page d'accueil sur le domaine de déploiement.

## Comptes de démonstration

| Rôle | Adresse e-mail | Mot de passe |
|---|---|---|
| Propriétaire | `dagbeto@rumitrack.bj` | `1234` |
| Berger | `berger@rumitrack.bj` | `1234` |

Le compte Berger est associé au Troupeau Nord dans les données initiales.

## Déploiement statique

Le projet ne nécessite ni serveur applicatif, ni framework, ni étape de compilation.

- Publiez le contenu du dossier du projet à la racine de l'hébergement statique.
- Conservez la structure des dossiers et fichiers : `index.html`, les autres pages HTML, `css/style.css` et `js/app.js`.
- Configurez l'hébergeur pour servir `index.html` comme page d'accueil.
- La démo peut aussi être lancée localement en ouvrant `index.html` dans un navigateur moderne.

Les styles et scripts utilisent des chemins relatifs (`css/style.css` et `js/app.js`). Les données et la session sont simulées dans le `localStorage` du navigateur : elles ne sont ni partagées entre appareils ni protégées comme avec une authentification serveur.
