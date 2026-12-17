# CampusOS — Deployment Guide

CampusOS is a static front-end project. It can be hosted on GitHub Pages or Netlify without a backend. Because data is stored in browser LocalStorage, a public deployment is suitable for a demo with sample data only.

## Before publishing

1. Run the manual checks in `TESTING_CHECKLIST.md`.
2. Remove or replace sample content if it could be mistaken for verified college information.
3. Do not add real student phone numbers, addresses, marks, IDs or other confidential information.
4. Keep `index.html`, `styles.css` and `app.js` together in the same published folder.
5. Keep a backup copy of your working project.

## Option A — GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new repository, for example `campusos-mini-project`.
3. Choose Public if you want the easiest free GitHub Pages setup and are comfortable making the source public. Otherwise review the Pages availability for your account/plan before choosing a private repository.
4. Upload the project files and folders. Ensure `index.html` is in the repository root (not buried inside an extra folder).
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then save.
8. Wait for the deployment to finish. GitHub will display the website URL in the Pages section. Open that URL and test the modules.

If you update the project later, upload/commit the changed files to the same branch. GitHub Pages will publish the update.

## Option B — Netlify manual deploy

1. Open Netlify and create/sign in to an account.
2. Choose the option to add a new site by manual deploy / drag and drop.
3. Drag the extracted project folder (the folder containing `index.html`, `styles.css` and `app.js`) into the deploy area.
4. Wait for the upload and deployment to finish.
5. Open the generated site URL and test the modules.
6. For later updates, deploy the updated folder again.

Netlify's interface labels may change. Follow its current dashboard instructions if the wording differs.

## After deployment: verify

- Open the live URL in a private/incognito window.
- Check that the CSS and JavaScript load (not an unstyled page).
- Navigate through every module.
- Test add/edit/delete on demo records.
- Test the help guide, help desk and scrolling.
- Refresh and confirm LocalStorage persistence in that same browser.
- Open the URL on a second device and note that records are not shared between devices.

## Important data warning

A hosted static app does not turn LocalStorage into a central database. Each visitor has their own browser storage. Do not use this version for actual college operations or confidential personal data. A future backend and secure authentication are required for that.
