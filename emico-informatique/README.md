# EMICO Informatique - Site Web

## Structure des fichiers
- `index.html` - Structure HTML du site (page unique avec sections Accueil / À propos / Boutique / Contact)
- `styles.css` - Styles CSS (variables, layout, composants)
- `script.js` - JavaScript (navigation, catalogue, panier, WhatsApp, zoom, formulaire de contact)
- `products.json` - **Catalogue des produits** (voir ci-dessous)

## ⚠️ Important : ouvrir le site via un serveur, pas en double-clic
Le catalogue est chargé dynamiquement depuis `products.json` via JavaScript (`fetch`).
Certains navigateurs (notamment Chrome) bloquent cette opération si vous ouvrez
`index.html` directement en double-cliquant dessus (protocole `file://`).

**Pour tester en local**, utilisez un petit serveur local, par exemple :
- Extension "Live Server" dans VS Code (clic droit sur `index.html` → "Open with Live Server")
- Ou en ligne de commande : `python3 -m http.server 8000` puis ouvrir `http://localhost:8000`

Une fois le site mis en ligne chez un hébergeur, ce problème ne se pose plus.

## ⚠️ À FAIRE avant mise en ligne : configurer le numéro WhatsApp
Tout le système de commande (bouton "Acheter", bouton WhatsApp par article, et
"Commander via WhatsApp" dans le panier) envoie les messages vers un seul numéro,
défini **une seule fois** en haut de `script.js` :
```js
const WHATSAPP_NUMBER = "XXXX";
```
Remplacez `XXXX` par le numéro WhatsApp de la boutique, au format international
**sans le signe +** (ex. `237690000000`). Ce numéro doit être un compte WhatsApp actif.

## Gérer le catalogue (products.json)
Chaque produit est une ligne dans `products.json` :
```json
{ "id": "p01", "nom": "Laptop HP ProBook", "description": "Ordinateur portable professionnel", "prix": 350000, "stock": 18, "image": "ordi.jpg", "categorie": "ordinateurs", "promo": true }
```
- `categorie` doit être l'une de : `ordinateurs`, `imprimantes`, `logiciels et securité`, `accessoires`
- `stock` : quantité disponible. À **0**, l'article s'affiche en "Rupture de stock" et le bouton "Acheter" est désactivé automatiquement.
- `promo: true` fait apparaître le produit avec un badge "Promo" et le met en avant dans le carrousel de la page d'accueil
- `image` doit correspondre à un fichier présent dans le dossier
- `description` : gardez-la courte — l'affichage est limité à 4 lignes maximum sur la fiche produit (au-delà, le texte est automatiquement tronqué en CSS)

**Pour ajouter, modifier ou retirer un article, ou mettre à jour le stock** (ex. lors du
recensement mensuel) : éditez uniquement `products.json`, pas besoin de toucher au HTML.
La boutique, le panier et le carrousel d'accueil se mettent à jour automatiquement.

## Panier et commande via WhatsApp
- Chaque article a deux boutons : **Acheter** (ajoute au panier, désactivé si rupture de stock)
  et **WhatsApp** (ouvre une conversation pré-remplie au sujet de cet article précis).
- L'icône panier (en haut à droite) ouvre un panneau récapitulatif : quantités modifiables,
  suppression d'article, total automatique.
- Le bouton **Commander via WhatsApp** dans le panier envoie la liste complète de la commande
  (articles, quantités, total) en message pré-rempli vers le numéro configuré dans `script.js`.
- Le panier est conservé dans le navigateur du visiteur (`localStorage`) : il n'est pas perdu
  en cas de rafraîchissement de la page, mais il est propre à chaque appareil/navigateur.
- Il n'y a pas de paiement en ligne intégré : la commande se conclut par échange WhatsApp
  avec un agent EMICO, qui confirme la disponibilité et organise le paiement/la livraison.

## Zoom sur les articles
Cliquer sur l'image d'un article (dans la boutique) l'ouvre en grand format. Fermeture avec
la croix, un clic en dehors de l'image, ou la touche Échap.

## Navigation par catégorie (carrousel d'accueil)
Cliquer sur une image du carrousel de la page d'accueil ouvre automatiquement la page Boutique
filtrée sur la catégorie de cet article. (Dans la boutique elle-même, les filtres se font via
les boutons de catégorie ; cliquer sur une carte produit n'y déclenche plus de navigation,
pour laisser la place au zoom et aux boutons d'action.)

## Contacts par ville
La page Contact affiche une carte par ville (Douala, Yaoundé, Bafoussam), chacune avec
2 numéros d'agents. Ces numéros sont en placeholder (`XXXX`) dans `index.html`, à remplacer
par les vrais numéros et adresses de chaque agence.

## Liens réseaux sociaux
Les liens WhatsApp, Facebook et Instagram sont en placeholder (`XXXX`) dans `index.html`
(page Contact et pied de page). Remplacez `XXXX` par les vraies URLs :
- WhatsApp : `https://wa.me/237XXXXXXXXX`
- Facebook : `https://facebook.com/votrepage`
- Instagram : `https://instagram.com/votrecompte`

Le lien e-mail est déjà fonctionnel (`emicoinfo@yahoo.fr`).

## Formulaire de contact
Le site étant statique (sans backend), le formulaire ouvre le client mail de l'utilisateur
avec les informations pré-remplies, adressées à `emicoinfo@yahoo.fr`. Pour changer cette adresse,
modifiez la constante `destination` dans `script.js` (fonction `setupContactForm`).

## Personnalisation
- **Couleurs** : variables CSS dans `:root` de `styles.css`
- **Contenu textuel** (Accueil, À propos) : directement dans `index.html`
- **Produits et stock** : dans `products.json` (voir plus haut)
- **Numéro WhatsApp** : constante `WHATSAPP_NUMBER` en haut de `script.js`

## Nouvelles fonctionnalités (v3)

### Bilingue FR / EN
Le bouton **FR / EN** dans la navbar bascule toute la traduction du site (textes fixes ET
catalogue produits). Le choix de langue est mémorisé (`localStorage`), donc conservé au
rafraîchissement de la page.
- Les textes fixes sont dans l'objet `TRANSLATIONS` en haut de `script.js` (clés `fr` / `en`).
- Chaque produit dans `products.json` a désormais un `nom_en` et une `description_en` en plus
  de `nom`/`description`. Pensez à les renseigner pour tout nouvel article.
- Pour ajouter un nouveau texte traduisible ailleurs dans le site : ajoutez `data-i18n="ma.cle"`
  sur l'élément HTML, puis `"ma.cle": "..."` dans les deux langues de `TRANSLATIONS`.

### Bandeau "Votre partenaire depuis 1991"
Animation discrète à côté du logo (navbar) et dans le pied de page. Le texte est piloté par la
clé `tagline` dans `TRANSLATIONS` — modifiable à un seul endroit pour toute la page.

### Nouvelles sections sur l'accueil
- **Nos catégories** ("Tout ce dont vous avez besoin, au même endroit") : grille cliquable qui
  renvoie vers la boutique filtrée sur la catégorie choisie.
- **Pourquoi EMICO** : 4 cartes de réassurance (livraison par ville, authenticité, SAV, paiement).
  Les textes sont volontairement neutres/vérifiables — à ajuster avec de vrais chiffres EMICO si
  vous en disposez (ex. nombre de clients, délais de livraison réels).

### Page FAQ
Nouvelle page dédiée (`page-faq`), accessible depuis la navbar et depuis le bouton "Voir la FAQ"
sur l'accueil. Accordéon : une seule question ouverte à la fois. Pour ajouter une question,
dupliquez un bloc `.faq-item` dans `index.html` et ajoutez les clés `faq.qX` / `faq.aX`
correspondantes dans `TRANSLATIONS` (fr + en).

### Bouton "Commander" et support
- **Commander** (navbar, à côté du panier) : renvoie directement vers la boutique.
- **Bouton support flottant** (bas de l'écran) et **"Contacter le support"** (page FAQ) : ouvrent
  une conversation WhatsApp pré-remplie, vers le même numéro que le reste du site
  (`WHATSAPP_NUMBER` dans `script.js`).

### Ce qui n'a PAS été ajouté (et pourquoi)
- **Suivi de commande en temps réel avec graphique** : nécessite un vrai backend avec des
  commandes réelles enregistrées en base de données. Un graphique sans données réelles
  afficherait des chiffres inventés — à construire uniquement lors de la phase e-commerce
  avec base de données.
- **Paiement direct sur le site (MTN MoMo / Orange Money / Carte)** : nécessite une intégration
  avec un agrégateur de paiement (CinetPay, Notchpay, PawaPay) et un backend pour confirmer les
  paiements. Afficher ces logos sans intégration réelle induirait les clients en erreur.


- HTML5 / CSS3 / JavaScript vanilla (aucune dépendance, aucun backend)
- Google Fonts (Montserrat + Open Sans) + Font Awesome (icônes)
- Panier géré côté navigateur (`localStorage`), sans base de données
- Responsive design (mobile-first)
