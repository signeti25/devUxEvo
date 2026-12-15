Séance 12 - Introduction aux Bases de Données Relationnelles et à Prisma
Introduction aux Bases de Données Relationnelles et à Prisma
Sommaire
#1-présentation-de-la-séance
#2-rappel-de-la-séance-précédente
#3-objectifs-de-la-séance
#4-pourquoi-utiliser-une-base-de-données
#5-les-limites-du-stockage-en-mémoire
#6-introduction-aux-bases-de-données-relationnelles
#7-comprendre-les-tables
#8-clés-primaires-et-clés-étrangères
#9-modélisation-du-projet-tmp
#10-introduction-aux-orm
#11-découverte-de-prisma
#12-installation-de-prisma
#13-initialisation-du-projet
#14-comprendre-le-fichier-schema-prisma
#15-création-du-modèle-teacher
#16-première-migration
#17-génération-du-client-prisma
#18-architecture-future-du-backend
#19-démonstration-enseignant
#20-travail-pratique-guidé
#21-travail-autonome
#22-bonus-pour-les-plus-avancés
#23-livrables-attendus
#24-checklist-de-fin-de-séance
#25-préparation-de-la-séance-14
#26-à-retenir
1. Présentation de la séance
Position dans le module
Nous commençons aujourd'hui la seconde partie du module.

Jusqu'à présent nous avons développé :

JavaScript
↓
Asynchronisme
↓
Node.js
↓
Express
↓
API REST

Notre API fonctionne.

Cependant elle possède encore une limitation importante :

Les données disparaissent
à chaque redémarrage.

Objectif principal
Remplacer :

const teachers = [];

par une véritable base de données.

C'est une étape majeure vers la construction d'une application professionnelle.

2. Rappel de la séance précédente
Nous avons construit :

TMP API v1

avec :

Express ;
JSON ;
CRUD ;
Postman.
Exemple actuel
const teachers = [
  {
    id: 1,
    nom: "Dupont"
  }
];

Problème
Si le serveur redémarre :

Toutes les données sont perdues.

Solution
Utiliser une base de données.

3. Objectifs de la séance
À la fin de cette séance vous serez capables de :

expliquer ce qu'est une base de données relationnelle ;
comprendre les notions de table et de relation ;
installer Prisma ;
créer un schéma Prisma ;
définir un modèle Teacher ;
générer une première base ;
préparer les opérations CRUD.
4. Pourquoi utiliser une base de données ?
Définition
Une base de données permet de stocker durablement les informations.

Avantages
Persistance
Les données survivent au redémarrage du serveur.

Organisation
Les données sont structurées.

Recherche
Les informations peuvent être retrouvées rapidement.

Sécurité
Les accès peuvent être contrôlés.

Exemples
Une base stocke :

des utilisateurs ;
des commandes ;
des enseignants ;
des matières ;
des messages.
5. Les limites du stockage en mémoire
Situation actuelle
const teachers = [];

Problème 1
Les données disparaissent.

Problème 2
Aucune historisation.

Problème 3
Aucun partage entre utilisateurs.

Problème 4
Impossible de gérer plusieurs milliers d'enregistrements efficacement.

Conclusion
Une base de données devient indispensable dès qu'une application dépasse le stade du prototype.

6. Introduction aux bases de données relationnelles
Définition
Une base relationnelle organise les données dans des tables.

Exemples connus
MySQL
PostgreSQL
SQL Server
Oracle
MariaDB

Dans ce module
Nous utiliserons principalement :

MySQL

Principe
Les données sont stockées sous forme de lignes et de colonnes.

7. Comprendre les tables
Exemple
Table :

Teachers

Colonnes
id
nom
prenom
email
bureau

Lignes
1 | Dupont | Jean
2 | Martin | Paul
3 | Durand | Marie

Vision simplifiée
+----+--------+--------+
| id | nom    | prenom |
+----+--------+--------+
| 1  | Dupont | Jean   |
| 2  | Martin | Paul   |
+----+--------+--------+

8. Clés primaires et clés étrangères
Clé primaire
Permet d'identifier une ligne de manière unique.

Exemple
id

Pourquoi ?
Deux enseignants peuvent avoir le même nom.

Mais :

Jamais le même id

Clé étrangère
Permet de lier deux tables.

Exemple
Teacher
↓
Subject

teacherId

permet de relier une matière à un enseignant.

9. Modélisation du projet TMP
Teacher
id
nom
prenom
email
bureau

Subject
id
code
title
hours
teacherId

Message
id
title
content
createdAt

Relations
Teacher
    ↓
Subject

Un enseignant peut avoir plusieurs matières.

10. Introduction aux ORM
Le problème
Une base de données parle SQL.

Exemple SQL
SELECT *
FROM Teacher;

JavaScript ne parle pas SQL naturellement
Il faut une couche intermédiaire.

Solution
Un ORM.

ORM
Signifie :

Object Relational Mapping

Avantage
Manipuler des objets JavaScript.

Au lieu de :

SELECT

on écrit :

prisma.teacher.findMany()

11. Découverte de Prisma
Définition
Prisma est un ORM moderne pour Node.js.

Avantages
simple ;
rapide ;
typé ;
moderne ;
très utilisé dans l'écosystème JavaScript.
Principe
Node.js
 ↓

Prisma
 ↓

MySQL

Notre futur CRUD
prisma.teacher.create()

prisma.teacher.findMany()

prisma.teacher.update()

prisma.teacher.delete()

12. Installation de Prisma
Installation
npm install prisma

Prisma Client
npm install @prisma/client

Vérification
Les dépendances apparaissent dans :

package.json

13. Initialisation du projet
Commande
npx prisma init

Résultat
Création :

prisma/

└── schema.prisma

Création
.env

Importance
Ces fichiers seront utilisés pendant tout le reste du module.

14. Comprendre le fichier schema.prisma
Définition
C'est le cœur de Prisma.

Il décrit
la base ;
les tables ;
les relations ;
les contraintes.
Structure
generator client {

}

datasource db {

}

model Teacher {

}

15. Création du modèle Teacher
Premier modèle
model Teacher {

  id      Int    @id @default(autoincrement())

  nom     String

  prenom  String

  email   String

  bureau  String

}

Lecture
id
Clé primaire.

autoincrement()
Identifiant généré automatiquement.

String
Chaîne de caractères.

Résultat attendu
Création de la table :

Teacher

16. Première migration
Objectif
Créer la structure réelle dans la base.

Commande
npx prisma migrate dev --config prisma7.config.ts --name init

Effet
Prisma :

Lit le schéma
↓
Génère SQL
↓
Crée les tables

Résultat
Une base prête à être utilisée.

17. Génération du Client Prisma
Commande
npm run prisma:generate

Objectif
Générer le client Prisma et son API JavaScript.

Résultat
Dans le backend, importer le client depuis :

src/lib/prisma.js

Nous pourrons alors utiliser :

prisma.teacher.findMany()

Exemple
import { prisma } from "./src/lib/prisma.js";

const teachers = await prisma.teacher.findMany();

18. Architecture future du Backend
Aujourd'hui
Route
 ↓

Tableau mémoire

Demain
Route
 ↓

Service
 ↓

Prisma
 ↓

MySQL

Puis
Route
 ↓

Controller
 ↓

Service
 ↓

Repository
 ↓

Prisma
 ↓

MySQL

19. Démonstration enseignant
Étape 1
Installer Prisma.

Étape 2
Initialiser Prisma.

Étape 3
Explorer :

schema.prisma

Étape 4
Créer :

Teacher

Étape 5
Exécuter :

migrate dev

Étape 6
Observer les tables créées.

20. Travail pratique guidé
Étape 1
Créer une branche Git :

feature/prisma-init

Étape 2
Installer Prisma.

Étape 3
Installer Prisma Client.

Étape 4
Initialiser Prisma.

Étape 5
Configurer la base.

Étape 6
Créer le modèle :

Teacher

Étape 7
Créer la migration.

Étape 8
Générer le client.

Étape 9
Vérifier que tout fonctionne.

21. Travail autonome
Exercice 1
Ajouter :

createdAt DateTime

Exercice 2
Ajouter :

updatedAt DateTime

Exercice 3
Créer le modèle :

Message

Exercice 4
Créer le modèle :

Subject

22. Bonus pour les plus avancés
Créer les relations :

Teacher
   ↔
Subject

Ajouter :

@relation

Préparer un schéma complet TMP.

23. Livrables attendus
Projet
tmp-backend

Prisma
schema.prisma

Base
Teacher

créée.

Migration
init

générée.

24. Checklist de fin de séance
Base de données
[ ] Comprendre une table
[ ] Comprendre une relation
Prisma
[ ] Installé
[ ] Initialisé
Schéma
[ ] Teacher créé
Migration
[ ] Migration exécutée
Client
[ ] Généré
25. Préparation de la séance 14
Lors de la prochaine séance nous allons approfondir Prisma.

Nous apprendrons :

les relations ;
les migrations avancées ;
les contraintes ;
la modélisation complète du projet TMP.
Nous construirons :

Teacher
Subject
Message

avec leurs liens.

26. À retenir
✅ Les tableaux mémoire atteignent rapidement leurs limites.

✅ Les bases relationnelles permettent une persistance durable.

✅ Une table contient des lignes et des colonnes.

✅ Une clé primaire identifie une ligne.

✅ Prisma est un ORM moderne pour Node.js.

✅ Le fichier schema.prisma décrit la structure de la base.

✅ Les migrations permettent de créer ou modifier la base automatiquement.

✅ Le backend TMP est désormais prêt à être connecté à une véritable base de données.

Travail personnel recommandé
Avant la séance 14 :

Réinstaller Prisma depuis zéro.
Recréer le modèle Teacher.
Générer une migration.
Comprendre chaque ligne du fichier schema.prisma.
Dessiner le modèle complet TMP avec :
Teacher ;
Subject ;
Message.
Objectif : maîtriser les fondations de Prisma avant d'attaquer les relations et les opérations CRUD réelles.

Modifié le: lundi 7 décembre 2026, 16:59