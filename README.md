# Nexora Intelligence website starter

A responsive React + Vite landing page for the proposed Nexora Intelligence brand.

## Requirements
- Node.js 18 or newer
- npm

## Run locally (Windows PowerShell)
1. Extract this ZIP file.
2. Open the extracted `nexora_intelligence_website` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```powershell
npm install
npm run dev
```

5. Open the local address printed by Vite (usually `http://localhost:5173`).

## Create a production build

```powershell
npm run build
```

The production website files will be created in the `dist` folder.

## Before publishing
- Replace `hello@nexora.example` in `src/main.jsx` with an email address you control.
- Update product descriptions and status to match what is actually available.
- Add real contact details and privacy/legal pages as appropriate.
- Confirm company-name, trademark and domain availability before using the name commercially.
- This is a frontend starter. It does not include a backend, working enquiry database, user accounts or payment processing.

## Deploy
You can deploy the generated `dist` folder to a static hosting provider such as Cloudflare Pages. Choose the Vite framework preset if building from the Git repository; build command: `npm run build`; output directory: `dist`.
