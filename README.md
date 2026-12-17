# CampusOS — Smart Campus Management System

CampusOS is a responsive, browser-based **B.Tech mini project** that demonstrates common campus administration tasks through a single dashboard. It is built with HTML5, CSS3 and vanilla JavaScript. No build step or package installation is required.

## Modules

- **Dashboard:** summary cards, sample attendance visualisation and recent campus information.
- **Students:** add, view, edit, delete and search student records.
- **Faculty:** maintain faculty directory records.
- **Attendance:** create and manage attendance entries.
- **Notices:** publish and manage campus announcements.
- **Events:** maintain campus event information.
- **Timetable:** add, edit and delete weekly class entries.
- **Assignments:** maintain assignment descriptions and due dates.
- **Feedback:** record and review student feedback.
- **Help:** Quick Guide and a separate topic-based Help Desk.

## Technology stack

| Technology | Use |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 | Layout, styling and responsive behaviour |
| JavaScript (ES6+) | Navigation, validation, rendering and CRUD actions |
| Browser LocalStorage | Save demonstration data in the current browser |
| VS Code / Live Server | Recommended development environment |

## Run locally

1. Extract the project ZIP.
2. Open the `smart-campus-management-system` folder in VS Code.
3. Open `index.html`.
4. Start it with Live Server, or double-click `index.html` to open it directly in a modern browser.

No Node.js, database server or package installation is needed for this front-end mini project.

## Deploy online

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for GitHub Pages and Netlify instructions. This is a static website, so it can be hosted on a static web host.

## Project documentation

- [Project report](PROJECT_REPORT.md)
- [Testing checklist](TESTING_CHECKLIST.md)
- [Deployment guide](DEPLOYMENT_GUIDE.md)

## Important scope and limitations

- This is a **front-end academic demonstration**, not a production-ready college information system.
- Records are stored in `localStorage` in the browser used to access the app. Data does not sync between users, browsers or devices.
- The Admin Demo label is a demonstration profile. There is no secure login, authentication or role-based authorization in this mini-project version.
- The dashboard chart and initial records are sample/demo content. Replace them with approved information if your institution permits it; otherwise identify them as sample data during a presentation.
- Do not enter real, confidential or sensitive student information into a publicly hosted demo.
- Clearing browser site data can remove the saved records. Export/backup functionality is not included in this phase.
- Google Fonts are loaded from Google when internet access is available; the system's core functionality is local and does not require a backend.

## Suggested next-semester upgrades

1. Backend API and server-side validation.
2. MySQL or MongoDB database.
3. Secure authentication, password hashing and role-based access.
4. Separate Admin, Faculty and Student portals.
5. Attendance report export, notifications and audit logs.
6. Automated tests and deployment pipeline.

## Author / institution details

Add your name, roll number, department, institution, guide name and academic session to the submitted project report. These details are intentionally left as editable placeholders rather than guessed.
