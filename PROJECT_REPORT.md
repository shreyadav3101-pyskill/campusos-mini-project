# CampusOS — Smart Campus Management System
## Mini Project Report (editable draft)

> Replace every bracketed field with your verified academic details. Confirm the report format and required sections with your department before submission.

## Title page details

- **Project title:** CampusOS — Smart Campus Management System
- **Submitted by:** [Student name]
- **Roll number:** [Roll number]
- **Course / department:** [Course and department]
- **Institution:** [College / institute name]
- **Project guide:** [Guide name]
- **Academic session:** [Session]

## 1. Abstract

CampusOS is a browser-based Smart Campus Management System developed as an academic mini project. It provides a unified dashboard to demonstrate common campus administration activities, including student and faculty record management, attendance, notices, events, timetable, assignments and feedback. The user interface is developed using HTML5 and CSS3, while JavaScript handles navigation, forms, record operations and browser-side data persistence. LocalStorage is used to retain demonstration records in the same browser. The project demonstrates how a simple web interface can organise campus-related information and provides a foundation for future development with a server, database and role-based access.

## 2. Problem statement

Campus-related information is often handled through separate registers, documents or communication channels. This can make it harder to view different categories of information in one place. CampusOS demonstrates a single web interface through which sample campus records and academic updates can be organised and reviewed.

## 3. Objectives

1. Build a simple and responsive campus-management interface.
2. Organise student and faculty information in dedicated modules.
3. Demonstrate attendance, timetable, notices, events and assignment management.
4. Provide create, view, update and delete operations where supported.
5. Retain demo records in the browser using LocalStorage.
6. Keep the codebase understandable and extendable for a future major project.

## 4. Project scope

The current phase is a front-end mini project. It is intended for demonstration and learning. It does not provide secure multi-user access, centralised data storage or integration with official college systems.

## 5. Modules

| Module | Description |
|---|---|
| Dashboard | Displays summary information and sample visualisations. |
| Students | Maintains student demo records. |
| Faculty | Maintains faculty demo records. |
| Attendance | Records student attendance entries. |
| Notices | Maintains campus announcements. |
| Events | Maintains event date, time and venue details. |
| Timetable | Maintains weekly class schedule entries. |
| Assignments | Maintains assignment subjects, descriptions and due dates. |
| Feedback | Records and displays feedback entries. |
| Help | Provides a quick guide and topic-based help desk. |

## 6. Software and hardware requirements

### Software

- Windows, macOS or Linux operating system
- Modern web browser (Chrome, Edge, Firefox or equivalent)
- Visual Studio Code (recommended)
- Live Server extension (optional for local development)

### Hardware

- Computer or laptop capable of running a modern browser
- Keyboard, pointing device and display
- Internet connection recommended for loading externally hosted Google Fonts; not required for core local operation after files are available

## 7. Technology description

- **HTML5:** structures pages, navigation, forms and content.
- **CSS3:** styles the dashboard, cards, tables, dialogs and responsive layouts.
- **JavaScript:** renders modules, handles user actions, validates selected fields and updates records.
- **LocalStorage:** saves the demo data in the current browser profile.

## 8. Working methodology

1. The user opens `index.html` in a browser.
2. JavaScript loads the saved dataset from LocalStorage. If no saved dataset exists, sample data is used.
3. The user selects a module from the navigation menu.
4. The module displays its records and available actions.
5. When a supported form is submitted, JavaScript updates the in-memory data and saves it to LocalStorage.
6. The page is rendered again to show the updated information.

## 9. Data storage

The application uses the LocalStorage key `campusOS_data_v1`. This storage belongs to the browser profile and origin in which the application is opened. It is not a shared college database. Opening the app on another device or in another browser does not automatically transfer records.

## 10. Testing

Use the separate [Testing Checklist](TESTING_CHECKLIST.md) to record the result of each test on the actual computer and browser used for demonstration. Do not mark tests as passed until they have been performed.

## 11. Advantages

- Simple interface and navigation.
- No server or database installation needed for the mini-project demo.
- Multiple campus-related modules are presented in one interface.
- Records can be added and updated in the browser.
- The codebase can be extended in a later semester.

## 12. Limitations

- No secure authentication or role-based access.
- LocalStorage is browser-specific and is not suitable as a central institutional database.
- No real-time multi-user synchronisation.
- Sample dashboard values and initial records are illustrative.
- No automated backup or restore feature is included.

## 13. Future enhancements

A future major-project version can add a backend API, a central database, secure login, Admin/Faculty/Student roles, server-side validation, attendance exports, notifications, audit logs and automated testing.

## 14. Conclusion

CampusOS demonstrates a front-end approach to organising common campus-management activities in one web application. The mini-project version focuses on core modules, usability and browser-side data persistence. Its modular structure provides a starting point for a more complete system in a future semester.
