Séance 15 - Développer avec des IA agentiques dans VS Code
Support de cours : Développer avec des IA agentiques dans VS Code
Stack technique : JavaScript / TypeScript, Node.js, Express, Prisma ORM, Pattern Repository
Objectif pédagogique : Comprendre le fonctionnement des agents de code et du standard Agent Skills, puis déléguer efficacement la finalisation d’une architecture backend existante dans Visual Studio Code.
Préambule : Comprendre les Agents IA et le standard Agent Skills
Avant de manipuler les outils dans Visual Studio Code, il est essentiel de comprendre la mécanique interne des agents de code ainsi que le standard ouvert Agent Skills qui permet de les spécialiser.

Partie A : Qu’est-ce qu’un Agent IA de coding ?
1. De l’assistant passif à l’agent autonome
Auto-complétion (Copilot classique) : Prédit les prochaines lignes à l’endroit du curseur. Le développeur reste l’unique pilote.
Chat conversationnel : Génère des explications ou des extraits de code isolés que le développeur doit copier-coller et adapter manuellement.
Agent IA (Mode Agent dans VS Code) : Un système autonome capable d’interagir directement avec votre environnement de développement. Il ne se contente pas de produire du texte : il agit sur le projet.
2. Anatomie et boucle d’exécution d’un Agent (Boucle ReAct)
Un agent repose sur un modèle de langage (LLM) couplé à un ensemble d’outils (Tools : lecture/écriture de fichiers, recherche sémantique, exécution de commandes terminal, serveurs MCP). Il fonctionne selon une boucle itérative (Reason + Act) :

Perception & Analyse du contexte : L’agent explore l’arborescence (src/, prisma/schema.prisma, package.json) pour comprendre l’état actuel du code.
Planification (Reasoning) : Il décompose votre objectif global en sous-étapes techniques ordonnées.
Action (Acting) : Il appelle des outils concrets (création d’un fichier repository, modification d’un contrôleur, exécution de npx prisma generate).
Observation & Auto-correction : Il lit le résultat de ses actions (logs du terminal, erreurs de syntaxe ou de typage) et ajuste son code jusqu’à atteindre un état fonctionnel.
Partie B : Qu’est-ce qu’un Agent Skill ? (Standard ouvert)
Un agent générique maîtrise la syntaxe de Node.js ou Prisma, mais il ne connaît pas vos conventions d’architecture. Pour combler ce manque sans rédiger d’immenses prompts à chaque requête, on utilise le standard ouvert Agent Skills (https://agentskills.io), initié par Anthropic et adopté par VS Code, GitHub Copilot, Claude Code, Cursor, Gemini CLI, etc.

1. Définition et structure d’un Skill
Un Agent Skill est un dossier léger et versionnable qui encapsule des connaissances procédurales et des workflows reproductibles. Son cœur est un fichier SKILL.md contenant des métadonnées (name et description) et des instructions précises :

mon-skill-backend/
├── SKILL.md       # Obligatoire : métadonnées (name, description) + procédures
├── scripts/       # Optionnel : scripts exécutables (ex: vérification de schéma)
├── references/    # Optionnel : documentation technique de référence
└── assets/        # Optionnel : templates de code (ex: modèle de Repository)
2. Pourquoi utiliser des Skills ?
Expertise métier encapsulée : Vous packagez vos règles d’architecture (ex. séparation Contrôleur / Repository) une fois pour toutes.
Reproductibilité : Les tâches complexes deviennent des procédures auditables et identiques pour tous les membres d’une équipe.
Portabilité : Un skill écrit une fois fonctionne sur n’importe quel IDE ou agent compatible.
3. Le mécanisme de « divulgation progressive » (Progressive Disclosure)
Pour ne pas saturer la mémoire (fenêtre de contexte) de l’agent avec des milliers de lignes d’instructions inutiles, les agents chargent les skills en trois étapes :

Découverte (Discovery) : Au démarrage, l’agent charge uniquement le name et la description de chaque skill installé (empreinte minimale).
Activation : Dès que votre demande correspond à la description d’un skill (ex. « Refactorise ce contrôleur avec Prisma »), l’agent lit l’intégralité du fichier SKILL.md dans son contexte.
Exécution : L’agent applique les instructions du skill, lit les fichiers de référence ou exécute les scripts associés au besoin.
1. Configurer et étendre son agent dans VS Code
A. L’écosystème ouvert : skills.sh
Le répertoire communautaire Skills (https://skills.sh) permet d’installer des compétences prêtes à l’emploi directement dans votre projet ou votre environnement global :

Installation en une commande :

npx skills add <owner/repo>
Exemples de skills pertinents pour notre stack :

prisma/skills (prisma-client-api, prisma-database-setup, prisma-cli) : Force l’agent à utiliser les bonnes pratiques Prisma (singleton PrismaClient, gestion des migrations, typage) plutôt que des syntaxes obsolètes.
mattpocock/skills (codebase-design, diagnosing-bugs, triage) : Aide l’agent à structurer proprement les modules et à diagnostiquer méthodiquement les erreurs d’exécution.
B. La personnalisation GitHub Copilot : awesome-copilot
Le dépôt Awesome GitHub Copilot (https://github.com/github/awesome-copilot) regroupe des configurations dédiées à VS Code :

Les Instructions (instructions/ ou .github/copilot-instructions.md) : Des règles de codage permanentes appliquées automatiquement par l’agent sur le dépôt.

Les Agents personnalisés (agents/) : Des profils spécialisés (ex. Architecte Backend ou Reviewer Prisma) couplés à des serveurs MCP (Model Context Protocol).

Les Plugins (plugins/) : Des bundles complets installables via la CLI Copilot :

copilot plugin install <plugin-name>@awesome-copilot
2. Atelier Pratique : Finaliser l’intégration Prisma & Repository
Contexte du projet étudiant
Vous disposez d’une API REST existante sous Node.js / Express dont les contrôleurs manipulent encore des données en mémoire (tableaux JS). Le fichier prisma/schema.prisma est déjà défini, mais la couche d’accès aux données (Pattern Repository) n’est pas encore implémentée ni reliée aux contrôleurs.

Étape 1 : Poser les garde-fous architecturaux (Instructions)
Créez un fichier .github/copilot-instructions.md à la racine du projet pour imposer vos conventions à l’agent :

# Règles d'architecture Backend
- Stack : Node.js, Express, Prisma ORM.
- Architecture en couches stricte : Routes -> Controllers -> Services -> Repositories -> Prisma.
- Les Controllers gèrent uniquement `req`, `res` et les codes HTTP (200, 201, 400, 404, 500).
- Les Repositories encapsulent tous les appels à `prisma.<model>`.
- Ne jamais instancier `new PrismaClient()` dans chaque fichier ; importer le singleton depuis `src/config/prisma.js`.
- Toujours gérer les erreurs Prisma connues (ex: code `P2025` pour enregistrement introuvable lors d'un update ou delete).
Étape 2 : Outiller l’agent avec les skills Prisma
Dans le terminal intégré de VS Code, ajoutez les compétences officielles Prisma depuis l’écosystème skills.sh :

npx skills add prisma/skills
Étape 3 : Déléguer l’implémentation au Mode Agent
Ouvrez le panneau Chat de VS Code (Ctrl+Alt+I ou Cmd+Alt+I), basculez le sélecteur en Mode Agent, et soumettez un prompt structuré par objectifs :

Prompt à soumettre à l’agent : « Analyse prisma/schema.prisma et la structure actuelle du dossier src/. 1. Crée un singleton Prisma propre dans src/config/prisma.js. 2. Implémente le repository src/repositories/userRepository.js avec les méthodes CRUD complètes en respectant nos instructions d’architecture. 3. Refactorise src/controllers/userController.js pour utiliser ce repository à la place du tableau en mémoire. 4. Vérifie que le client Prisma est bien généré et que le serveur démarre sans erreur. »

Étape 4 : Revue critique et validation (Rôle de l’ingénieur)
L’agent va éditer plusieurs fichiers et demander l’autorisation d’exécuter des commandes (ex. npx prisma generate). Votre rôle consiste désormais à auditer le résultat :

Découplage : Le contrôleur est-il totalement exempt d’appels directs à Prisma ?
Gestion des cas limites : L’agent a-t-il géré le cas où findUnique renvoie null (renvoi d’un statut HTTP 404 Not Found) ?
Sécurité des données : Les champs sensibles (ex. password) sont-ils exclus des réponses JSON (select ou omit dans Prisma) ?
Asynchronisme : Tous les appels au repository utilisent-ils await avec une gestion d’erreurs (try/catch ou next(err)) ?
3. Bonnes pratiques et pièges à éviter
Procéder de manière incrémentale : Ne demandez pas la refonte de 10 entités en un seul prompt. Travaillez entité par entité (ex. d’abord User, tester et valider, puis Project ou Order).
Garder le contrôle sur le terminal : Lisez systématiquement les commandes proposées par l’agent avant de cliquer sur Autoriser. Attention aux commandes destructrices (npx prisma migrate reset) sur une base partagée.
Versionner avant chaque session agentique : Faites un git commit propre avant de lancer l’agent sur plusieurs fichiers afin d’inspecter facilement ses modifications via git diff ou d’annuler rapidement (git checkout .).
Document 1 : Exemple de Skill personnalisé (SKILL.md)

Ce fichier est à placer dans un dossier dédié de votre projet (par exemple .github/skills/prisma-repository-pattern/SKILL.md ou .agents/skills/prisma-repository-pattern/SKILL.md).

Modifié le: jeudi 10 décembre 2026, 19:37
Précédent
Suivant
