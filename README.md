# Notion-style editor with reorderable tables

This app is a browser-based Notion-style workspace prototype. It includes a page sidebar, editable rich-text pages, a formatting toolbar, and an inline database table whose rows and columns can be edited and reordered with drag-and-drop.

## Browser-only testing

Yes — once the app is already running on a local dev server or deployed to a hosted URL, you can test the user-facing solution entirely in a web browser. You do **not** need terminal commands for the manual QA flow itself.

Use the in-app **Browser QA** checklist at the bottom of the page, or follow these steps:

1. Open the deployed app URL, or open `http://localhost:3000` if someone has already started the local dev server for you.
2. Confirm the **Notion Clone** header and **Acme Workspace** sidebar are visible.
3. Click **Product Roadmap** and **Meeting Notes** in the sidebar to verify page switching.
4. Click **+ New page** and confirm a new untitled page appears and opens.
5. Type in the editor and use **Bold**, **Italic**, **Bullets**, **Numbers**, and **Divider**.
6. Edit cells directly in the **Launch tracker** table.
7. Drag row handles (`⋮⋮`) to reorder rows.
8. Drag column header handles (`⋮⋮`) to reorder columns.
9. Click **+ Row** and **+ Column** to confirm the inline table expands.

If you only have the source repository on your machine and no hosted URL, a browser alone cannot compile and serve the React app. In that case, someone or some deployment service must start or host the app first; after that, browser-only testing is enough.

## Available scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm test -- --watchAll=false`

Runs the automated test suite once.

### `npm run build`

Builds the app for production to the `build` folder.
