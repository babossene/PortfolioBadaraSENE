# Résumé des Modifications - Portfolio Badara SENE

## BONJOUR BsTech

Refonte complète de la **responsivité** du portfolio 3D pour **téléphone**, **tablette** et **ordinateur**, en conservant la **navbar fixe** en bas, l'animation cube 3D et le design existant.

### Fichiers modifiés

1. **`index.html`** :
   - Ajout de `viewport-fit=cover` dans la balise `<meta name="viewport">` pour gérer proprement les encoches / zones sûres mobiles (`safe-area-inset-bottom`).
   - Harmonisation de la classe du titre de la section About (`section-title` → `title`) afin que les styles responsives et l'alignement s'appliquent correctement.

2. **`style.css`** :
   - **Corrections de bugs CSS existants** :
     - Suppression du point-virgule parasite avant `.about-info .btn`.
     - Correction de l'imbrication cassée de `@media (max-width: 350px)` dans `@media (max-width: 400px)`.
     - Réduction de la scrollbar géante (`5rem` → `.6rem`).
     - Correction des sélecteurs avec espace parasite (`.img-box.home-img:hover` et `.portfolio-box.work .portfolio-item::before`).
     - Correction de `.tech-used` (`border-bottom: 1rem` qui écrasait la bordure → `padding-bottom: 1rem`).
     - Correction de la transition sur `.service-icon a i` (`transform: .3s` → `transition: .3s`).
     - Correction du padding des infobulles `.tooltip` (`.3rem .1rem` → `.3rem 1rem`).
     - Ajout de `isolation: isolate;` sur `.img-box.about-img` pour garantir la visibilité du portrait.
   - **Navbar fixe adaptative** :
     - Pilule flottante centrée avec effet `backdrop-filter: blur(12px)` sur ordinateur et tablette (`width: min(40rem, calc(100% - 2.4rem))`).
     - Barre fixe ancrée plein écran en bas sur petit téléphone (`<= 480px`) avec `env(safe-area-inset-bottom)`.
     - Taille des SVG pilotée en CSS (`2.6rem`) et zones tactiles agrandies.
   - **Sections fluides (téléphone / tablette / ordinateur)** :
     - Passage du conteneur 3D à `height: 100vh; height: 100dvh;` et `width: 100%` pour éviter la coupure liée à la barre d'adresse mobile et les barres horizontales.
     - Remplacement du `padding-bottom: 28rem` rigide des sections `Resume` et `Portfolio` par un layout `flex` plein écran (`tab-wrapper { flex: 1; min-height: 0; }`) permettant aux grilles de défiler exactement au-dessus de la navbar fixe.
     - Typographies et portrait circulaire dimensionnés avec `clamp()` pour un rendu équilibré du petit smartphone (`320px`) jusqu'aux grands écrans (`1440px+`).
     - Grille **My Work** en 2 colonnes équilibrées sur ordinateur/tablette (`min-width: 769px`) et 1 colonne fluide sur téléphone, avec `min-height` pour éviter l'écrasement des cartes.
     - **Support tactile (`@media (hover: none), (max-width: 768px)`)** : affichage direct et lisible des infos projets avec dégradé sombre translucide et masquage des infobulles au survol.
     - Formulaire de contact en grille 2 colonnes sur ordinateur/tablette et 1 colonne pleine largeur sur téléphone (`<= 600px`).
     - **Breakpoints structurés** : `<= 1200px` (laptop), `<= 992px` (tablette paysage), `<= 820px` (tablette portrait, incluant iPad `768px`), `<= 600px` (téléphone), `<= 480px` (petit téléphone), `<= 350px` (très petit téléphone), ainsi que les règles `max-height` pour les écrans paysage / faible hauteur.

3. **`script.js`** :
   - Commentaires complets en français.
   - Sécurisation des sélecteurs `.active` avant suppression de classe.
   - Réinitialisation automatique du défilement (`scrollTop = 0`) lors du changement de section ou d'onglet pour une meilleure UX mobile.

4. **Plan d'implémentation** :
   - Sauvegardé dans `implementation_plan.md`.

---

## Mise à jour — Refonte de la section My Services

### BONJOUR BsTech

Correction complète de l'onglet **My Services** (anciennement `My service`) dans la section **Portfolio**.

1. **`index.html`** :
   - Correction des fautes d'orthographe : `My service` → `My Services`, `Graphic desing` → `Graphic Design`, `UI/IX Desing` → `UI/UX Design`.
   - Remplacement du texte factice `Lorem ipsum` de **UI/UX Design** par une vraie description professionnelle en français.
   - Correction des icônes : `Graphic Design` (`bx-code-alt` dupliquée → `bx-palette`) et `Maintenance et mise à jour` (`bx-signal-5` → `bx-wrench`).
   - Remplacement des liens vides `href="#"` par des liens fonctionnels vers la section **Contact** (`class="service-contact-link"` + `aria-label`).
   - Harmonisation et amélioration des descriptions des 6 services.

2. **`style.css`** :
   - **Correction du conflit de spécificité CSS** : `.portfolio-icon a:nth-child(1)` ciblait aussi les cartes services (ce qui cassait l'orientation de la flèche et ajoutait une marge à droite de `1rem`) → limité à `.work-icon`.
   - Flèche des services désormais bien orientée vers le haut-droite (`-135deg`) avec rotation fluide (`-180deg`) au survol.
   - Grille **My Services** équilibrée : **3 colonnes × 2 lignes** sur ordinateur, **2 colonnes × 3 lignes** sur tablette (`≤ 1024px`) et **1 colonne** sur téléphone (`≤ 600px`).
   - Cartes uniformisées (`align-items: stretch`, `height: 100%`), bordure subtile illuminée en cyan au survol, légère élévation et meilleure lisibilité des textes.

3. **`script.js`** :
   - Ajout d'un gestionnaire en français sur `.service-contact-link` pour ouvrir automatiquement la section **Contact** lorsqu'on clique sur la flèche d'un service.

---

## Correctif Critique — Clic bloqué sur My Services (et onglets 3D)

### BONJOUR BsTech

Résolution du problème : *« si je clique sur My services les informations ne viennent pas »*.

1. **Cause exacte trouvée (reproduite dans Chrome)** :
   - Sur une face du cube 3D (`.section` avec `rotateY(-90deg)` / `rotateY(-180deg)` à l'intérieur de `.box { transform-style: preserve-3d; }`), les propriétés `overflow: hidden` / `overflow-y: auto` **cassaient la détection des clics (`hit-testing`)** dans Chromium : `elementFromPoint()` sur l'onglet **My Services** renvoyait `<div class="container">` au lieu de `<div class="tab-list portfolio-list">`, donc le clic n'atteignait jamais le JavaScript.
   - Bonus trouvé via capture d'écran : la flèche `bx-arrow-back` des cartes services avec `rotate(-135deg)` pointait vers le bas-droite (`↘`) au lieu du haut-droite (`↗`).

2. **`style.css`** :
   - Remplacement de `overflow-x: hidden; overflow-y: auto;` sur `.section` et `overflow: hidden;` sur `.resume, .portfolio` par **`overflow: visible;`** (le défilement des grilles reste assuré par `.tab-grid`).
   - Ajout de **`pointer-events: none;`** sur `.section` et **`pointer-events: auto;`** sur `.section.active` pour qu'aucune face cachée du cube 3D ne bloque les clics.
   - Ajout de `position: relative; z-index: 5;` sur `.tab-box`.
   - Correction de l'orientation des flèches de **My Services** : `rotate(-135deg)` → **`rotate(135deg)`** (`↗`) et au survol `rotate(-180deg)` → **`rotate(180deg)`** (`→`).

3. **Vérifications réalisées dans Chrome** :
   - Test de clic réel (`elementFromPoint` → `.click()`) :
     - **Resume → Compétences** : ✅ cliquable et actif.
     - **Portfolio → My Services** : ✅ cliquable, `opacity: 1`, `visibility: visible`, **My Work** bien masqué.
     - **Flèche d'une carte service → Contact** : ✅ redirection fonctionnelle vers la section **Contact**.
   - Captures visuelles validées sur **ordinateur (`1440×900`)**, **tablette (`768×1024`)** et **téléphone (`375×812`)**.

---

## Création du Résumé de CV au Format PDF

### BONJOUR BsTech

Génération d'un **résumé de CV professionnel en 1 page A4 au format PDF**, fidèle aux informations et à l'identité visuelle du portfolio (bleu nuit `#171f2b` + cyan `#00e5ff`).

1. **`CV_Badara_SENE.pdf`** :
   - **1 page A4**, générée proprement via Chrome (`--no-pdf-header-footer --print-to-pdf`).
   - **En-tête** : photo circulaire (`images/badara.png`), nom, titre *Développeur Back-End & DevOps*, téléphone, e-mail, localisation et WhatsApp.
   - **Colonne gauche** : Compétences techniques classées par catégorie (Back-End, Front-End, Bases de données, Design & UI/UX, Systèmes/Cloud/Sécurité), Services proposés, Atouts clés et Langues.
   - **Colonne droite** : Profil synthétique, Expériences professionnelles (2021–Présent, 2023, 2019), Formations académiques (Master 1 UADB, Licence INM, BTS CFPT Sénégal-Japon, Bac S2) et Projets réalisés (Senegal Business, Immobilier SaaS, FootFatick, Portfolio 3D).
   - **Orthographe harmonisée** en français soigné.
   - **Vérification visuelle** effectuée sur la page PDF générée (rendu équilibré, aucun débordement).

2. **`index.html`** :
   - Le bouton **Download CV** pointe désormais directement vers `CV_Badara_SENE.pdf` avec l'attribut `download="CV_Badara_SENE.pdf"`.
