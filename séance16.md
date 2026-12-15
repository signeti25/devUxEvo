Séance 16 - Introduction à MongoDB, NoSQL et Persistance DocumentaireIntroduction à MongoDB, NoSQL et Persistance Documentaire
Développement Full-Stack JavaScript Moderne
 
Séance 16 - Introduction à MongoDB, NoSQL et Persistance Documentaire
1. Présentation de la séance
Position dans le module
Jusqu’à présent nous avons travaillé avec :

MySQL
+
Prisma
Nous avons développé :

TMP API + SQL
fonctionnelle.

Nouvelle étape
Aujourd’hui nous découvrons :

MongoDB
et les bases de données :

NoSQL
Pourquoi cette séance est importante ?
Dans le monde professionnel, toutes les applications n’utilisent pas forcément SQL.

De nombreuses entreprises utilisent :

MongoDB
pour :

les API modernes ;
les applications cloud ;
les plateformes web ;
le stockage documentaire.
Objectif principal
Comprendre :

SQL
      VS
NoSQL
et construire une version MongoDB du projet TMP.

2. Rappel des séances précédentes
Ce que nous savons faire
Nous possédons :

Express
 ↓

Repository
 ↓

Prisma
 ↓

MySQL
Fonctionnalités
CRUD complet ;
migrations ;
relations ;
persistance des données.
Aujourd’hui
Nous allons découvrir une approche totalement différente.

3. Objectifs de la séance
À la fin de cette séance vous serez capables de :

comprendre ce qu’est MongoDB ;
comprendre le NoSQL ;
distinguer SQL et NoSQL ;
manipuler des documents ;
créer des collections ;
utiliser MongoDB Compass ;
préparer l’utilisation de Mongoose.
4. Pourquoi étudier MongoDB ?
Constat
Les données modernes deviennent parfois :

très volumineuses ;
peu structurées ;
évolutives.
Exemple
Un enseignant peut posséder :

{
  nom: "Dupont"
}
Puis plus tard :

{
  nom: "Dupont",
  competences: []
}
Puis :

{
  nom: "Dupont",
  competences: [],
  certifications: []
}
SQL
Nécessite souvent :

Modification de schéma
MongoDB
Permet davantage de souplesse.

5. SQL vs NoSQL
SQL
Organisation :

Table
 ↓
Ligne
 ↓
Colonne
NoSQL
Organisation :

Collection
 ↓
Document
 ↓
JSON
SQL
Structure rigide.

MongoDB
Structure flexible.

SQL
Très adapté :

données fortement structurées ;
relations complexes.
MongoDB
Très adapté :

API modernes ;
documents ;
données évolutives.
6. Qu’est-ce qu’une base documentaire ?
Définition
MongoDB est une base :

Document Store
Principe
Les données sont stockées sous forme de documents.

Exemple
{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean@tmp.fr"
}
Observation
Ce document ressemble beaucoup à un objet JavaScript.

Avantage
Très naturel pour un développeur JavaScript.

7. Comprendre les documents
Définition
Une unité de stockage MongoDB.

Exemple
{
  "_id": "...",
  "nom": "Martin",
  "prenom": "Paul",
  "bureau": "B105"
}
Comparaison
SQL
Ligne
MongoDB
Document
Format
MongoDB utilise :

BSON
(Binary JSON)

8. Comprendre les collections
Définition
Une collection contient plusieurs documents.

Exemple
teachers
Contient :

Teacher 1
Teacher 2
Teacher 3
Comparaison
SQL
Table
MongoDB
Collection
9. Architecture MongoDB
Schéma général
Database
   ↓

Collections
   ↓

Documents
Exemple TMP
tmp
 ↓

teachers
subjects
messages
Chaque collection contient
Des documents JSON.

10. Installation de MongoDB
Version utilisée
MongoDB Community
Installation
Télécharger puis installer :

MongoDB Server
Vérification
Le service doit être démarré.

Port par défaut
27017
11. MongoDB Compass
Définition
Interface graphique officielle de MongoDB.

Objectif
Permettre :

d’explorer ;
d’insérer ;
de modifier ;
de supprimer.
Comparable à
Prisma Studio
Avantage
Très visuel.

12. Création de la base TMP
Première base
tmp
Contenu
teachers
subjects
messages
Résultat
Nous retrouvons les mêmes concepts que dans Prisma.

Différence
Le stockage est documentaire.

13. Création des collections
Collection Teachers
teachers
Collection Subjects
subjects
Collection Messages
messages
Règle
Une collection regroupe un même type d’objet métier.

14. Structure des documents TMP
Teacher
{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean@tmp.fr",
  "bureau": "B105"
}
Subject
{
  "code": "WEB301",
  "title": "JavaScript",
  "hours": 24
}
Message
{
  "title": "Maintenance",
  "content": "Maintenance prévue"
}
15. Comparaison Prisma et MongoDB
Prisma
ORM
MongoDB
Base documentaire
Prisma
Table
MongoDB
Collection
Prisma
Ligne
MongoDB
Document
16. Comparaison Table vs Collection
SQL
Teacher
Structure fixe :

id
nom
prenom
email
MongoDB
teachers
Structure plus flexible.

Exemple
Deux documents peuvent avoir :

des champs différents.

17. Comparaison Ligne vs Document
SQL
1 ligne = 1 enregistrement
MongoDB
{
  "nom": "Dupont"
}
Un document est proche :

D'un objet JavaScript
Conséquence
Très confortable pour les développeurs Node.js.

18. Premières opérations MongoDB
Insérer
Créer un document.

Lire
Afficher les documents.

Modifier
Changer un champ.

Supprimer
Retirer un document.

Observation
Nous retrouvons déjà :

CRUD
19. Architecture du projet TMP version NoSQL
Version actuelle
Express
 ↓

Prisma
 ↓

MySQL
Nouvelle version
Express
 ↓

Mongoose
 ↓

MongoDB
Séance suivante
Nous remplacerons Prisma par Mongoose.

20. Démonstration enseignant
Étape 1
Installer MongoDB.

Étape 2
Installer MongoDB Compass.

Étape 3
Créer :

tmp
Étape 4
Créer :

teachers
Étape 5
Insérer plusieurs documents.

Étape 6
Créer :

subjects
Étape 7
Créer :

messages
21. Travail pratique guidé
Étape 1
Installer MongoDB.

Étape 2
Installer Compass.

Étape 3
Créer la base :

tmp
Étape 4
Créer :

teachers
Étape 5
Insérer au moins 5 enseignants.

Étape 6
Créer :

subjects
Étape 7
Créer :

messages
Étape 8
Explorer les documents.

22. Travail autonome
Exercice 1
Ajouter 20 enseignants.

Exercice 2
Ajouter plusieurs matières.

Exercice 3
Ajouter plusieurs messages.

Exercice 4
Simuler des recherches dans Compass.

Exercice 5
Comparer SQL et MongoDB.

23. Bonus pour les plus avancés
Créer des documents plus complexes.

Exemple :

{
  "nom": "Dupont",
  "competences": [
    "JavaScript",
    "React",
    "Node.js"
  ]
}
Créer :

{
  "nom": "Martin",
  "certifications": [
    {
      "nom": "AWS"
    }
  ]
}
Observer la flexibilité obtenue.

24. Livrables attendus
Base
tmp
Collections
teachers
subjects
messages
Données
Au moins :

5 enseignants ;
5 matières ;
3 messages.
Compréhension
SQL vs NoSQL.

25. Checklist de fin de séance
MongoDB
installé
opérationnel
Compass
installé
connecté
Base
tmp créée
Collections
teachers
subjects
messages
Données
documents créés
26. Préparation de la séance 17
Lors de la prochaine séance nous utiliserons :

Mongoose
Nous apprendrons :

Schema ;
Model ;
Validation ;
CRUD ;
Repository Pattern.
Objectif
Créer :

TMP API MongoDB
connectée à la base documentaire.

27. À retenir
✅ MongoDB est une base documentaire NoSQL.

✅ Une collection remplace une table.

✅ Un document remplace une ligne.

✅ Les documents ressemblent fortement aux objets JavaScript.

✅ MongoDB est très utilisé avec Node.js.

✅ MongoDB Compass permet de manipuler visuellement les données.

✅ Le projet TMP possède maintenant deux trajectoires possibles : - SQL avec Prisma ; - NoSQL avec MongoDB.

✅ Nous sommes prêts à connecter Express à MongoDB grâce à Mongoose.

Travail personnel recommandé
Avant la séance 17 :

Installer MongoDB sur votre machine.
Installer MongoDB Compass.
Créer la base TMP.
Créer les collections principales.
Manipuler plusieurs documents manuellement.
Comparer SQL et MongoDB sur les mêmes données.
Objectif : comprendre parfaitement la logique documentaire avant d’introduire Mongoose et les opérations CRUD automatiques.

Modifié le: jeudi 10 décembre 2026, 19:37