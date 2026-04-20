# TOUTJAVA - Plateforme Communautaire Pan-Béninoise

Ceci est le prototype expert de la plateforme **TOUTJAVA**, une application Next.js 15 moderne conçue pour dynamiser les échanges et la vie communautaire au Bénin.

## 🚀 Fonctionnalités Implémentées

### 1. Gestion des Communautés
- **Hub Éducatif :** Espaces dédiés aux écoles avec système intégré de **paiement des frais scolaires** via TOUTJAVA Pay.
- **Réseau Professionnel :** Pages vitrines pour les entreprises et associations locales.
- **Services Intégrés :** Téléchargement de relevés de notes et gestion de la restauration scolaire.

### 2. Place de Marché (Marketplace)
- **Commerce Local :** Interface fluide pour acheter et vendre des produits au sein de la communauté.
- **Formulaire de Vente :** Système interactif pour publier de nouveaux articles.
- **Vérification par QR Code :** Système sécurisé pour confirmer les échanges physiques.

### 3. Intelligence Artificielle (Google Gemini)
- **Recommandations :** IA analysant les besoins pour suggérer des produits ou services VPN.
- **Économie de Crédits :** Interface d'achat et suivi de consommation de crédits IA.

### 4. Réseau Social & Messagerie
- **Fil d'Actualité :** Partage de médias et réactions communautaires.
- **Messagerie :** Système de conversations privées entre membres.

## 🛠 Stack Technique
- **Framework :** Next.js 15 (App Router)
- **UI :** Shadcn/UI, Tailwind CSS
- **Backend :** Firebase (Auth, Firestore, App Hosting - *Plan Blaze requis*)
- **IA :** Genkit & Google Gemini Flash 2.5

## 🌍 Configuration du Domaine (toutjava.bj)

### Liaison Plesk vers Firebase :
1. **Console Firebase :** Aller dans *App Hosting* > *Domaines* > *Ajouter toutjava.bj*.
2. **Plesk DNS :** 
   - Supprimer les anciens enregistrements A/AAAA.
   - Ajouter les adresses IP (enregistrements A) fournies par Firebase.
   - Ajouter l'enregistrement TXT de validation si demandé.
3. **Validation :** Google générera le certificat SSL automatiquement (prévoir 1h à 24h).

### Cas "Site Not Found" :
Si vous voyez ce message sur `toutjava.bj`, c'est que les DNS sont corrects mais que :
- Soit le déploiement n'a pas été lancé depuis Firebase Studio.
- Soit le domaine n'est pas encore associé dans la section *App Hosting* de la console.

## 📦 Exportation du Prototype
Pour récupérer l'intégralité du code source sur votre machine :
1. Copiez le contenu des fichiers depuis l'explorateur de Firebase Studio.
2. Utilisez le script `npm run archive` si vous avez accès à un terminal local dans l'environnement de build.

---
*Ce projet est un prototype fonctionnel expert, optimisé pour le domaine toutjava.bj.*
