# Structure du projet `M2-Workshops`

Ce projet est organisé de manière à séparer clairement la logique applicative, les vues, les styles et la configuration.

```
M2-Workshops/
│
├── README.md             # Documentation principale du projet
├── *.json                # Fichiers de configuration (package.json, etc.)
│
├── src/                  # Dossier source du projet
│   ├── style/            # Feuilles de style (CSS, SCSS, etc.)
│   │
│   ├── views/            # Templates de vues (EJS, HTML, etc.)
│   │
│   ├── *.js              # Fichiers JavaScript (logique serveur, routes, etc.)
│
```

### Détails

* **README.md** : document de présentation du projet, instructions d’installation et d’utilisation.
* **Fichiers `.json`** : configuration du projet (ex : `package.json`, `tsconfig.json`, etc.).
* **`/src/style/`** : contient les fichiers de style utilisés pour la mise en forme des vues.
* **`/src/views/`** : contient les templates de rendu côté serveur (ex : EJS, Pug ou HTML).
* **`/src/*.js`** : contient les fichiers JavaScript du projet (Express, routes, contrôleurs, etc.).

---

Cette organisation permet de **séparer la logique applicative (JS)** de la **présentation (views, styles)** et de garder une structure claire et maintenable.
