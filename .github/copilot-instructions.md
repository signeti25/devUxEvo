# Règles d'architecture Backend
- Stack : Node.js, Express, Prisma ORM.
- Architecture en couches stricte : Routes -> Controllers -> Services -> Repositories -> Prisma.
- Les Controllers gèrent uniquement `req`, `res` et les codes HTTP (200, 201, 400, 404, 500).
- Les Repositories encapsulent tous les appels à `prisma.<model>`.
- Ne jamais instancier `new PrismaClient()` dans chaque fichier ; importer le singleton depuis `src/config/prisma.js`.
- Toujours gérer les erreurs Prisma connues (ex: code `P2025` pour enregistrement introuvable lors d'un update ou delete).
