# StudentHub - Student Management System

Individual React JS project (BS Computer Science, 5th semester). Built with React, React Router and plain CSS.
No backend: data is saved in the browser with localStorage.

## Run it in VS Code
1. Install Node.js (version 18 or newer) from https://nodejs.org if you don't have it. Check with `node -v`.
2. Open this folder in VS Code (File > Open Folder > `studenthub`).
3. Open the terminal (Ctrl + `) and run:
```
npm install
npm run dev
```
4. Open the link shown in the terminal (usually http://localhost:5173).

Other commands: `npm run build` (production build into `dist/`), `npm run preview` (serve the build).

## Requirements checklist
| Requirement from the brief | Where it is |
|---|---|
| Dashboard with total, active, inactive counts | `src/pages/Dashboard.jsx` (counts calculated from the students array) |
| Add, All, Edit, Delete student | `AddStudent.jsx`, `AllStudents.jsx`, `EditStudent.jsx`, delete in `App.jsx` + `ConfirmDialog.jsx` |
| Name, Email, Course, Semester, Status | `src/components/StudentForm.jsx` |
| Search students, filter by course or status | Top bar search (`Topbar.jsx`) + filters in `AllStudents.jsx` |
| About and Contact pages | `About.jsx`, `Contact.jsx` |
| Left-side navigation bar, links open the right pages | `Sidebar.jsx` + routes in `App.jsx` |
| Dashboard updates after add / edit / delete | Dashboard reads the same `students` state |
| Components, props, useState, useEffect, React Router | Used throughout (see VIVA_NOTES.md) |
| Responsive CSS | `src/index.css` (mobile menu under 900px) |
| localStorage | `src/utils/storage.js` + `useEffect` in `App.jsx` |

## Folder structure
```
src/
  main.jsx            starts React and BrowserRouter
  App.jsx             main state (students, search, theme), CRUD functions, routes
  constants.js        course, semester and status lists
  index.css           all styling (light and dark theme)
  utils/storage.js    localStorage helpers and the 4 sample students
  components/         Sidebar, Topbar, StatCard, StudentTable, StudentForm, Pagination,
                      StatusBadge, ConfirmDialog, HeroArt, Icons
  pages/              Dashboard, AddStudent, EditStudent, AllStudents, About, Contact, NotFound
```

## Push to GitHub (do this before Monday)
1. Create an account at https://github.com and click New repository. Name it `studenthub`. Leave it empty (no README).
2. In the VS Code terminal, inside the project folder:
```
git init
git add .
git commit -m "StudentHub React project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/studenthub.git
git push -u origin main
```
3. Open the repository page in your browser, check that the `src` folder is there, and share that link.
(`node_modules` and `dist` are ignored by `.gitignore`, so they are not uploaded. This is correct.)

## Reset the data
Open the browser console (F12) and run `localStorage.clear()`, then refresh. The 4 sample students come back.
