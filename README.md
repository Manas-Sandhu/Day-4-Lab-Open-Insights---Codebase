# Kanban Board

A small task board built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step. Tasks are stored in your browser's `localStorage`.

## Features

- Add a task (with an optional description) to the **To Do** column
- Move a task left or right across **To Do → In Progress → Done**
- Edit a task's title
- Delete a task
- Search tasks by title
- Clear all tasks in the **Done** column
- A task count is shown on each column header

## How to run

Pick whichever is easiest for you:

**Option A — VS Code Live Server (recommended)**
1. Open this folder in VS Code.
2. Install the "Live Server" extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option B — Open the file directly**
- Double-click `index.html` to open it in your browser.

**Option C — A local server from the terminal**
```bash
# using Node (no install needed)
npm start

# or using Python
python3 -m http.server 3000
# then open http://localhost:3000
```

## Project structure

```
kanban-board/
├── index.html    # markup and layout
├── styles.css    # styling
├── app.js        # main application logic (state, add, move, delete, edit, search, persistence)
└── utils.js      # helper functions (id, date formatting, html escaping, card rendering)
```

## Notes

This board is provided as a working starting point for a hands-on exercise. Run it, use it, and explore how it behaves.
# Day-4-Lab-Open-Insights---Codebase
