# Portfolio – Mohamed Aziz (React + Vite)

## Lancer
    npm install
    npm run dev       # développement -> http://localhost:5173
    npm run build     # production    -> dossier dist/
    npm run preview   # tester le build

## Structure
- `src/data/content.js` : tout le texte (projets, compétences, parcours, email). Modifie ici.
- `src/pages/` : Home, Projects, Skills, Contact
- `src/components/` : Header, Footer, Section, Chips, Shot
- `public/img/` : images
- Attestation : mets le PDF dans `public/` puis `ATTESTATION_URL = "attestation-tac-tic.pdf"` dans `content.js`.
