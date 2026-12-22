# Prakash Prajapat • Portfolio

Use Node.js 22.12+ or 24. In the extracted directory, run `npm ci` then `npm run dev`. Open the local URL printed by Vite.

## Deploy with Vercel Hobby

Push the extracted project to a GitHub repository. In Vercel choose Add New → Project, import the repository, select Vite and deploy. The build command is `npm run build` and the output directory is `dist`. No environment variables are needed.

## Editing

In main.jsx, add the properties `live` and `code` with your full HTTPS URLs to each object in the projects array. Each button switches from an email request to a direct link independently. The contact form opens a local email draft and requires an email handler. No messages are stored. Replace public/Prakash-Prajapat.pdf to update the résumé. The profile image is bundled locally from the GitHub profile.
