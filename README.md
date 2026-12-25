# HelpDesk — Responsive Support Ticketing Tool

A responsive support ticket management frontend built with React and CSS.

## Features
- View a ticket list with requester, category, priority, status, and date.
- Create new support tickets with a form.
- Open a ticket to view its details.
- Update ticket status: Open, In Progress, or Closed.
- Search tickets and filter by status.
- Responsive layout for desktop, tablet, and mobile.
- Saves ticket changes in browser `localStorage`.

## Tech stack
- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Run locally
1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal.

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
ticketing-tool/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Notes
This project is a frontend demonstration. Ticket data is stored locally in the browser and is not connected to a backend or shared database.
