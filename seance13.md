Séance 13 - Modélisation Avancée avec Prisma, Relations et Migrations
Séance 14 - Modélisation Avancée avec Prisma, Relations et Migrations
Sommaire
#1-présentation-de-la-séance
#2-rappel-de-la-séance-précédente
#3-objectifs-de-la-séance
#4-rappel-sur-la-modélisation-de-données
#5-comprendre-les-relations
#6-relations-un-à-plusieurs
#7-modélisation-du-projet-tmp
#8-le-modèle-teacher
#9-le-modèle-subject
#10-le-modèle-message
#11-découverte-des-relations-prisma
#12-comprendre-relation-et-foreign-key
#13-les-contraintes-de-données
#14-les-migrations
#15-modification-du-schéma
#16-cycle-de-vie-dune-migration
#17-visualiser-la-base-de-données
#18-prisma-studio
#19-architecture-cible-du-backend
#20-démonstration-enseignant
#21-travail-pratique-guidé
#22-travail-autonome
#23-bonus-pour-les-plus-avancés
#24-livrables-attendus
#25-checklist-de-fin-de-séance
#26-préparation-de-la-séance-15
#27-à-retenir
1. Présentation de la séance
Position dans le module
Lors de la séance précédente, nous avons découvert :

les bases de données relationnelles ;
les tables ;
les colonnes ;
les clés primaires ;
Prisma ;
les migrations.
Nous avons créé notre premier modèle :

model Teacher

Aujourd'hui, nous allons construire la structure complète des données du projet TMP.

Objectif principal
Transformer une simple table :

Teacher

en un véritable modèle de données comprenant :

Teacher
↓
Subject
↓
Message

avec des relations entre les entités.

2. Rappel de la séance précédente
Premier modèle
model Teacher {

  id      Int     @id @default(autoincrement())

  nom     String

  prenom  String

  email   String

  bureau  String

}

Première migration
npx prisma migrate dev --name init

Résultat
La table :

Teacher

a été créée dans la base.

Limitation actuelle
Nous ne pouvons stocker que :

Des enseignants

Objectif
Ajouter les autres entités du projet.

3. Objectifs de la séance
À la fin de cette séance vous serez capables de :

modéliser une base relationnelle ;
comprendre les relations entre tables ;
créer plusieurs modèles Prisma ;
utiliser une clé étrangère ;
générer de nouvelles migrations ;
faire évoluer proprement une base de données.
4. Rappel sur la modélisation de données
Question
Que faut-il stocker dans TMP ?

Réponse
Enseignants
Teacher

Matières
Subject

Messages
Message

Règle
Chaque concept métier important devient généralement :

Une table

5. Comprendre les relations
Cas réel
Un enseignant peut enseigner plusieurs matières.

Exemple
Jean Dupont

enseigne :

JavaScript
Node.js
React

Observation
Une matière appartient à :

Un enseignant

Nous devons créer un lien entre les tables.
6. Relations un à plusieurs
Définition
On parle de relation :

One To Many

ou :

1 → N

Exemple
Teacher
     |
     |
     +---- Subject
     +---- Subject
     +---- Subject

Lecture
Un enseignant :

Peut posséder plusieurs matières

Une matière :

Appartient à un seul enseignant

7. Modélisation du projet TMP
Modèle global
Teacher
   |
   |
   +---------- Subject

Message

Vision simplifiée
Teacher
 ↓

Subject

Message indépendant

Pourquoi ?
Pour conserver un modèle pédagogique simple.

8. Le modèle Teacher
Version enrichie
model Teacher {

  id        Int       @id @default(autoincrement())

  nom       String

  prenom    String

  email     String

  bureau    String

  subjects  Subject[]

}

Nouvelle propriété
subjects

Signification
Un enseignant possède :

Plusieurs matières

9. Le modèle Subject
Création
model Subject {

  id         Int      @id @default(autoincrement())

  code       String

  title      String

  hours      Int

  teacherId  Int

  teacher    Teacher  @relation(
                fields: [teacherId],
                references: [id]
              )

}

Lecture
Chaque matière possède :

Un enseignant

identifié par :

teacherId

10. Le modèle Message
Création
model Message {

  id         Int      @id @default(autoincrement())

  title      String

  content    String

  createdAt  DateTime @default(now())

}

Particularité
Un message est indépendant.

Exemple
Maintenance prévue

Réunion pédagogique

Nouvelle procédure

11. Découverte des relations Prisma
Schéma complet
Teacher
      |
      |
      +----- Subject

Prisma doit connaître
la relation ;
la clé étrangère ;
la table référencée.
Côté Teacher
subjects Subject[]

Côté Subject
teacher Teacher

Ensemble
Ils décrivent la relation complète.

12. Comprendre relation et foreign key
Clé primaire
Dans Teacher :

id

Clé étrangère
Dans Subject :

teacherId

Exemple
Teacher 1

JavaScript
teacherId = 1

React
teacherId = 1

Résultat
Les matières sont reliées à l'enseignant.

13. Les contraintes de données
Pourquoi ?
Empêcher les données incohérentes.

Exemple
Un email doit être unique.

Prisma
email String @unique

Résultat
Impossible d'avoir :

Deux enseignants
avec le même email

Bonnes pratiques
Utiliser :

@unique

sur :

email
code matière

14. Les migrations
Définition
Une migration décrit l'évolution de la structure de la base.

Cas pratique
Nous ajoutons :

Subject

La structure change
Une nouvelle migration devient nécessaire.
Commande
npx prisma migrate dev \
--name add-subject

15. Modification du schéma
Situation
Nous modifions :

schema.prisma

Prisma détecte
Nouveaux modèles
Nouvelles colonnes
Nouvelles relations

Puis
Génère automatiquement SQL

Gain
Pas besoin d'écrire manuellement :

CREATE TABLE
ALTER TABLE

16. Cycle de vie d'une migration
Étape 1
Modifier :

schema.prisma

Étape 2
Lancer :

migrate dev

Étape 3
Prisma génère :

SQL

Étape 4
La base est mise à jour.

Étape 5
Le client Prisma est régénéré.

17. Visualiser la base de données
Objectif
Comprendre ce qui a réellement été créé.

Vérifier
tables ;
colonnes ;
relations.
Outils possibles
MySQL Workbench
DBeaver
Prisma Studio

18. Prisma Studio
Définition
Interface graphique officielle de Prisma.

Lancement
npx prisma studio

Résultat
Ouverture d'une interface web.

Fonctions
consulter les données ;
créer des lignes ;
modifier ;
supprimer.
Avantage
Très utile pour déboguer.

19. Architecture cible du backend
Avant
Routes
 ↓

Tableaux mémoire

Maintenant
Routes
 ↓

Services
 ↓

Prisma
 ↓

Base SQL

Séance suivante
Nous remplacerons progressivement le stockage mémoire.

20. Démonstration enseignant
Étape 1
Créer :

Subject

Étape 2
Créer :

Message

Étape 3
Ajouter la relation.

Étape 4
Créer la migration.

Étape 5
Lancer :

npx prisma studio

Étape 6
Vérifier les tables.

21. Travail pratique guidé
Étape 1
Ouvrir :

schema.prisma

Étape 2
Compléter :

Teacher

Étape 3
Créer :

Subject

Étape 4
Créer :

Message

Étape 5
Définir la relation.

Étape 6
Ajouter :

@unique

sur l'email.

Étape 7
Créer une migration.

Étape 8
Générer le client Prisma.

Étape 9
Lancer Prisma Studio.

22. Travail autonome
Exercice 1
Ajouter :

createdAt

sur les trois modèles.

Exercice 2
Ajouter :

updatedAt

Exercice 3
Ajouter :

@unique

sur :

email
code

Exercice 4
Dessiner le modèle relationnel.

23. Bonus pour les plus avancés
Créer :

Teacher
 ↕
Subject
 ↕
Message

avec plusieurs relations supplémentaires.

Ajouter :

description

sur Subject.

Créer un schéma complet proche d'une application réelle.

24. Livrables attendus
Modèles Prisma
Teacher
Subject
Message
Relations
Teacher → Subject
Contraintes
email unique
code unique
Migrations
Fonctionnelles.

25. Checklist de fin de séance
Modélisation
[ ] Teacher
[ ] Subject
[ ] Message
Relations
[ ] teacherId
[ ] @relation
Contraintes
[ ] @unique
Prisma
[ ] migration générée
[ ] client généré
Studio
[ ] ouvert
[ ] testé
26. Préparation de la séance 15
Lors de la prochaine séance nous allons enfin connecter Prisma au backend Express.

Nous apprendrons :

create()
findMany()
findUnique()
update()
delete()

Objectif
Remplacer complètement :

const teachers = []

par :

prisma.teacher

Résultat attendu
Notre API TMP utilisera une vraie base de données.

27. À retenir
✅ Une application professionnelle repose sur une base de données structurée.

✅ Chaque entité métier devient un modèle.

✅ Les relations permettent de relier les données.

✅ Une clé étrangère relie deux tables.

✅ Prisma simplifie considérablement la gestion d'une base SQL.

✅ Les migrations permettent de faire évoluer la structure de la base dans le temps.

✅ Prisma Studio permet de visualiser et manipuler les données.

✅ Le projet TMP dispose maintenant d'un véritable modèle de données prêt à être exploité par l'API Express.

Travail personnel recommandé
Avant la séance 15 :

Recréer le schéma complet sans regarder le cours.
Comprendre précisément :
@id
@default
@unique
@relation
Générer plusieurs migrations.
Utiliser Prisma Studio.
Être capable d'expliquer le lien entre :
Teacher
   ↓
Subject

Objectif : arriver à la séance suivante prêt à développer un CRUD complet directement connecté à la base de données.

Modifié le: mardi 8 décembre 2026, 16:44