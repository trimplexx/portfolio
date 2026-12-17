---
name: "storage-files-ui"
category: "study"
order: 3
year: "2024–2025"
role: "The app's front end"
tech:
  - "React 18"
  - "Vite"
  - "React95"
  - "styled-components"
  - "Tailwind CSS"
  - "React Router"
  - "Axios"
summary:
  - "A file manager that looks and behaves like Windows 95."
links:
  code:
    - "https://github.com/trimplexx/storage-files-ui"
gallery:
  - src: "./screenshots/files.webp"
    alt: "Files on a Windows 95-style desktop"
  - src: "./screenshots/context-menu.webp"
    alt: "File context menu"
  - src: "./screenshots/upload.webp"
    alt: "File upload window"
  - src: "./screenshots/options.webp"
    alt: "Account menu"
  - src: "./screenshots/login.webp"
    alt: "Sign-in"
---

## What it does

- Registration, sign-in and account editing in Windows 95-style windows.
- Uploading up to 5 files at once (up to 5 MB each), downloading and deleting, also in bulk.
- A paginated file list with icons by file type and a right-click context menu.

## How it is built

- React 18 with Vite. Windows, buttons and icons come from the React95 library (styled-components), and Tailwind CSS handles the responsive layout.
- API calls through Axios with the token in a header, session and file list state in React Context.
- React Router with separate routes for sign-in, registration and the file view.
