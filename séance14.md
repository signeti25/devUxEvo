Séance 14 - CRUD avec Prisma, Repository Pattern et Connexion de l'API TMP à la Base de Données
Séance 15 - CRUD avec Prisma, Repository Pattern et Connexion de l'API TMP à la Base de Données
Sommaire
#1-présentation-de-la-séance
#2-rappel-des-séances-précédentes
#3-objectifs-de-la-séance
#4-passage-du-stockage-mémoire-à-la-base-de-données
#5-comprendre-le-rôle-du-client-prisma
#6-première-connexion-à-la-base
#7-opérations-crud-avec-prisma
#8-findmany
#9-findunique
#10-create
#11-update
#12-delete
#13-introduction-au-repository-pattern
#14-architecture-cible-du-backend
#15-création-du-teacherrepository
#16-connexion-dexpress-et-prisma
#17-gestion-des-erreurs
#18-tests-avec-postman
#19-démonstration-enseignant
#20-travail-pratique-guidé
#21-travail-autonome
#22-bonus-pour-les-plus-avancés
#23-livrables-attendus
#24-checklist-de-fin-de-séance
#25-bilan-du-bloc-prisma
#26-préparation-de-la-séance-16
#27-à-retenir
1. Présentation de la séance
Position dans le module
Nous terminons aujourd'hui le bloc consacré à Prisma et aux bases de données relationnelles.

Jusqu'à présent nous avons :

développé une API Express ;
créé un schéma Prisma ;
généré des migrations ;
construit les modèles :
Teacher ;
Subject ;
Message.
Aujourd'hui nous allons connecter notre API Express à une véritable base de données.

Objectif principal
Remplacer définitivement :

const teachers = [];

par :

prisma.teacher

À partir de maintenant, les données seront stockées durablement dans la base.

2. Rappel des séances précédentes
Séance 13
Découverte :

des bases relationnelles ;
des tables ;
des ORM ;
de Prisma.
Séance 14
Création :

Teacher

Subject

Message

Construction :

des relations ;
des contraintes ;
des migrations.
Aujourd'hui
Nous allons exploiter réellement ces modèles dans le backend Express.

3. Objectifs de la séance
À la fin de cette séance vous serez capables de :

utiliser Prisma dans une API Express ;
lire des données avec Prisma ;
créer des données avec Prisma ;
modifier des données ;
supprimer des données ;
comprendre le Repository Pattern ;
remplacer un stockage en mémoire par une base SQL.
4. Passage du stockage mémoire à la base de données
Version actuelle
const teachers = [];

Exemple
teachers.push(newTeacher);

Limites
données perdues au redémarrage ;
aucun stockage permanent ;
peu réaliste.
Nouvelle approche
await prisma.teacher.create(...)

Résultat
Les données sont enregistrées directement dans MySQL.

5. Comprendre le rôle du Client Prisma
Définition
Le Client Prisma est une bibliothèque JavaScript automatiquement générée à partir du fichier :

schema.prisma

Objectif
Permettre à JavaScript de dialoguer avec la base.

Schéma
Express
    ↓

Prisma Client
    ↓

MySQL

Exemple
Au lieu d'écrire :

SELECT * FROM Teacher

nous écrirons :

prisma.teacher.findMany()

6. Première connexion à la base
Import
import { PrismaClient }
from "@prisma/client";

Initialisation
const prisma =
  new PrismaClient();

Utilisation
await prisma.teacher.findMany();

Bonne pratique
Créer une seule instance Prisma pour toute l'application.

7. Opérations CRUD avec Prisma
Prisma fournit directement toutes les opérations CRUD.

Lecture multiple
findMany()

Lecture unique
findUnique()

Création
create()

Modification
update()

Suppression
delete()

8. findMany()
Objectif
Retourner plusieurs enregistrements.

Exemple
const teachers =
  await prisma.teacher.findMany();

Résultat
[
  {...},
  {...},
  {...}
]

Utilisation
Route :

GET /teachers

Exemple Express
app.get(
  "/teachers",
  async (req, res) => {

    const teachers =
      await prisma.teacher.findMany();

    res.json(teachers);

  }
);

9. findUnique()
Objectif
Rechercher un enregistrement unique.

Exemple
const teacher =
  await prisma.teacher.findUnique({

    where: {
      id: 1
    }

  });

Utilisation
GET /teachers/:id

Attention
L'identifiant doit être unique.

Gestion d'absence
Si l'enseignant n'existe pas :

null

est retourné.

10. create()
Objectif
Créer une ressource.

Exemple
const teacher =
  await prisma.teacher.create({

    data: {

      nom: "Dupont",

      prenom: "Jean",

      email: "jean@tmp.fr",

      bureau: "B105"

    }

  });

Utilisation
POST /teachers

Résultat
Nouvelle ligne créée dans la base.

11. update()
Objectif
Modifier une ressource existante.

Exemple
await prisma.teacher.update({

  where: {
    id: 1
  },

  data: {
    bureau: "A205"
  }

});

Utilisation
PUT /teachers/:id

Important
L'enseignant doit exister.

12. delete()
Objectif
Supprimer une ligne.

Exemple
await prisma.teacher.delete({

  where: {
    id: 1
  }

});

Utilisation
DELETE /teachers/:id

Résultat
L'enregistrement disparaît de la base.

13. Introduction au Repository Pattern
Pourquoi ?
Aujourd'hui nous pourrions écrire :

app.get(...)

et utiliser Prisma directement dans la route.

Mauvaise pratique
Route
 +
 Accès BDD
 +
 Logique métier

dans le même fichier.

Bonne pratique
Route
 ↓

Service
 ↓

Repository
 ↓

Prisma

Avantages
maintenance ;
évolutivité ;
tests ;
réutilisation.
14. Architecture cible du backend
Architecture professionnelle
Routes
   ↓

Services
   ↓

Repositories
   ↓

Prisma
   ↓

MySQL

Aujourd'hui
Nous introduisons le niveau :

Repository

Plus tard
Nous conserverons exactement la même architecture avec MongoDB.

15. Création du TeacherRepository
Nouveau dossier
repositories/

Nouveau fichier
TeacherRepository.js

Responsabilité
Gérer tous les accès à la table :

Teacher

Méthodes attendues
findAll()

findById()

create()

update()

delete()

16. Connexion d'Express et Prisma
Route
GET /teachers

Schéma d'exécution
Navigateur
     ↓

Express
     ↓

TeacherRepository
     ↓

Prisma
     ↓

MySQL

Résultat
Le backend devient réellement connecté à une base.

17. Gestion des erreurs
Pourquoi ?
La base peut :

être indisponible ;
recevoir des données invalides ;
retourner des erreurs.
Utiliser try/catch
try {

}
catch(error) {

}

Exemple
app.get(
  "/teachers",
  async (req, res) => {

    try {

      const teachers =
        await repository.findAll();

      res.json(teachers);

    } catch(error) {

      res.status(500).json({

        error:
          "Internal Server Error"

      });

    }

  }
);

Règle
Toutes les routes Prisma doivent être protégées par :

try/catch

18. Tests avec Postman
Test 1
GET /teachers

Test 2
POST /teachers

Test 3
GET /teachers/{id}

Test 4
PUT /teachers/{id}

Test 5
DELETE /teachers/{id}

Vérification
Observer directement les données via :

npx prisma studio

19. Démonstration enseignant
Étape 1
Créer :

TeacherRepository.js

Étape 2
Créer :

findAll()

Étape 3
Créer :

findById()

Étape 4
Créer :

create()

Étape 5
Brancher les routes Express.

Étape 6
Tester avec Postman.

Étape 7
Vérifier via Prisma Studio.

20. Travail pratique guidé
Étape 1
Créer :

repositories/

Étape 2
Créer :

TeacherRepository.js

Étape 3
Initialiser Prisma.

Étape 4
Créer :

findAll()

Étape 5
Créer :

findById()

Étape 6
Créer :

create()

Étape 7
Créer :

update()

Étape 8
Créer :

delete()

Étape 9
Connecter les routes.

Étape 10
Tester avec Postman.

21. Travail autonome
Exercice 1
Créer :

SubjectRepository

Exercice 2
Créer :

MessageRepository

Exercice 3
Créer :

TeacherService

intermédiaire.

Exercice 4
Ajouter des validations.

Exercice 5
Ajouter :

404 Teacher Not Found

22. Bonus pour les plus avancés
Créer :

findByEmail()

Créer :

findByOffice()

Ajouter un filtrage :

GET /teachers?bureau=B105

Ajouter un tri :

GET /teachers?sort=nom

23. Livrables attendus
Backend
Connecté à Prisma.

CRUD
Complet :

GET
POST
PUT
DELETE
Persistence
MySQL utilisée.

Architecture
Repository Pattern mis en place.

24. Checklist de fin de séance
Prisma
[ ] Prisma Client utilisé
[ ] Connexion fonctionnelle
Repository
[ ] findAll()
[ ] findById()
[ ] create()
[ ] update()
[ ] delete()
API
[ ] GET
[ ] POST
[ ] PUT
[ ] DELETE
Tests
[ ] Postman
[ ] Prisma Studio
Gestion erreurs
[ ] try/catch
[ ] HTTP 404
[ ] HTTP 500
25. Bilan du bloc Prisma
Nous savons désormais
✅ créer une base relationnelle.

✅ créer des modèles Prisma.

✅ générer des migrations.

✅ utiliser Prisma Client.

✅ connecter Express et MySQL.

✅ réaliser un CRUD complet.

Résultat obtenu
TMP API + Prisma

Première version réellement persistante du projet.
26. Préparation de la séance 16
Nous allons maintenant découvrir :

MongoDB

et :

Mongoose

Objectif
Créer une seconde implémentation de notre application.

Comparaison
Prisma + SQL
      VS
MongoDB + Mongoose

Nous pourrons comparer :

relationnel ;
documentaire ;
ORM ;
ODM.
27. À retenir
✅ Prisma fournit directement les opérations CRUD.

✅ findMany() permet de lire plusieurs lignes.

✅ findUnique() permet de lire une seule ligne.

✅ create() ajoute des données.

✅ update() modifie des données.

✅ delete() supprime des données.

✅ Le Repository Pattern permet de séparer les responsabilités.

✅ L'API TMP est maintenant reliée à une véritable base MySQL.

✅ Nous possédons désormais une véritable application backend persistante.

Travail personnel recommandé
Avant la séance 16 :

Refaire le CRUD complet sans regarder le support.
Créer plusieurs enseignants dans Prisma Studio.
Tester tous les endpoints Postman.
Comprendre précisément :
findMany ;
findUnique ;
create ;
update ;
delete.
Dessiner l'architecture :
Express
 ↓

Repository
 ↓

Prisma
 ↓

MySQL

Objectif : maîtriser complètement Prisma avant de découvrir l'approche NoSQL avec MongoDB.

Modifié le: mercredi 9 décembre 2026, 16:55