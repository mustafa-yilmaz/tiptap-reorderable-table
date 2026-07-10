import React, { createContext, useMemo, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import "./TableEditor.css";

export const ActiveEditorContext = createContext({ setActiveEditor: () => {} });

const initialPages = [
  {
    id: "workspace-home",
    icon: "🏠",
    title: "Company Home",
    updated: "Just now",
    favorite: true,
    content: `
      <h1>Company Home</h1>
      <p>Welcome to your Notion-style workspace. Type directly in this page, add headings, lists, tasks, and use the database table below for structured planning.</p>
      <h2>Quick notes</h2>
      <ul><li>Use the left sidebar to switch pages.</li><li>Use the toolbar to format rich text.</li><li>Drag row and column handles in the inline table to reorder it.</li></ul>
    `,
  },
  {
    id: "roadmap",
    icon: "🚀",
    title: "Product Roadmap",
    updated: "Today",
    favorite: false,
    content: `
      <h1>Product Roadmap</h1>
      <p>Plan projects with nested docs, rich text, inline editing, and a draggable table block.</p>
      <h2>Now</h2><p>Ship the editor shell, page system, and reorderable database table.</p>
      <h2>Next</h2><p>Add persistence, sharing, comments, and API integrations.</p>
    `,
  },
  {
    id: "meeting-notes",
    icon: "📝",
    title: "Meeting Notes",
    updated: "Yesterday",
    favorite: false,
    content: `
      <h1>Meeting Notes</h1>
      <p><strong>Agenda:</strong> goals, blockers, decisions, and owners.</p>
      <ul><li><p>Decision log</p></li><li><p>Action items</p></li><li><p>Follow-ups</p></li></ul>
    `,
  },
];

const defaultTable = {
  columns: ["Task", "Owner", "Status", "Priority"],
  rows: [
    ["Build Notion-style editor", "Design", "In progress", "High"],
    ["Add draggable rows", "Frontend", "Done", "High"],
    ["Add draggable columns", "Frontend", "Done", "High"],
    ["Prepare launch checklist", "Ops", "Not started", "Medium"],
  ],
};


const browserTestSteps = [
  "Open the app in a browser and confirm the Notion Clone header and Acme Workspace sidebar are visible.",
  "Click Product Roadmap and Meeting Notes in the sidebar to confirm page switching works without a reload.",
  "Click + New page and confirm a new untitled page appears and opens in the sidebar.",
  "Type in the document editor, then use Bold, Italic, Bullets, Numbers, and Divider from the toolbar.",
  "Edit any Launch tracker cell directly in the table.",
  "Drag a row handle (⋮⋮) onto another row to reorder rows.",
  "Drag a column header handle (⋮⋮) onto another header to reorder columns.",
  "Click + Row and + Column and confirm the table grows inline on the page.",
];

const blockTypes = [
  { icon: "T", label: "Text", description: "Editable paragraphs and notes" },
  { icon: "H", label: "Headings", description: "Section titles and hierarchy" },
  { icon: "☑", label: "Tasks", description: "To-do lists and action items" },
  { icon: "▦", label: "Database", description: "Inline reorderable table" },
  { icon: "💬", label: "Comments", description: "Collaboration-ready discussion" },
  { icon: "🔎", label: "Search", description: "Find pages and content" },
];

function reorderItems(items, fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) {
    return items;
  }

  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

function NotionTable({ table, onChange }) {
  const [draggedRow, setDraggedRow] = useState(null);
  const [draggedColumn, setDraggedColumn] = useState(null);

  const updateCell = (rowIndex, columnIndex, value) => {
    const rows = table.rows.map((row, currentRowIndex) =>
      currentRowIndex === rowIndex
        ? row.map((cell, currentColumnIndex) => (currentColumnIndex === columnIndex ? value : cell))
        : row
    );
    onChange({ ...table, rows });
  };

  const updateColumn = (columnIndex, value) => {
    onChange({
      ...table,
      columns: table.columns.map((column, currentIndex) => (currentIndex === columnIndex ? value : column)),
    });
  };

  const moveRow = (fromIndex, toIndex) => {
    onChange({ ...table, rows: reorderItems(table.rows, fromIndex, toIndex) });
  };

  const moveColumn = (fromIndex, toIndex) => {
    onChange({
      columns: reorderItems(table.columns, fromIndex, toIndex),
      rows: table.rows.map((row) => reorderItems(row, fromIndex, toIndex)),
    });
  };

  const addRow = () => {
    onChange({ ...table, rows: [...table.rows, table.columns.map(() => "")] });
  };

  const addColumn = () => {
    const nextColumnNumber = table.columns.length + 1;
    onChange({
      columns: [...table.columns, `Column ${nextColumnNumber}`],
      rows: table.rows.map((row) => [...row, ""]),
    });
  };

  return (
    <section className="database-block" aria-label="Inline editable reorderable table">
      <div className="database-header">
        <div>
          <span className="eyebrow">Inline database</span>
          <h2>Launch tracker</h2>
        </div>
        <div className="database-actions">
          <button onClick={addRow}>+ Row</button>
          <button onClick={addColumn}>+ Column</button>
        </div>
      </div>

      <div className="table-scroll">
        <table className="notion-table">
          <thead>
            <tr>
              <th className="handle-heading">↕</th>
              {table.columns.map((column, columnIndex) => (
                <th
                  key={`${column}-${columnIndex}`}
                  draggable
                  onDragStart={() => setDraggedColumn(columnIndex)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => {
                    moveColumn(draggedColumn, columnIndex);
                    setDraggedColumn(null);
                  }}
                  className={draggedColumn === columnIndex ? "dragging" : ""}
                >
                  <span className="drag-handle" title="Drag to reorder column">⋮⋮</span>
                  <input
                    aria-label={`Column ${columnIndex + 1} title`}
                    value={column}
                    onChange={(event) => updateColumn(columnIndex, event.target.value)}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={`row-${rowIndex}`}
                draggable
                onDragStart={() => setDraggedRow(rowIndex)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  moveRow(draggedRow, rowIndex);
                  setDraggedRow(null);
                }}
                className={draggedRow === rowIndex ? "dragging" : ""}
              >
                <td className="row-handle" title="Drag to reorder row">⋮⋮</td>
                {row.map((cell, columnIndex) => (
                  <td key={`cell-${rowIndex}-${columnIndex}`}>
                    <textarea
                      aria-label={`${table.columns[columnIndex]} row ${rowIndex + 1}`}
                      value={cell}
                      onChange={(event) => updateCell(rowIndex, columnIndex, event.target.value)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const TableEditor = () => {
  const [pages, setPages] = useState(initialPages);
  const [activePageId, setActivePageId] = useState(initialPages[0].id);
  const [table, setTable] = useState(defaultTable);
  const [activeEditor, setActiveEditor] = useState(null);
  const activePage = pages.find((page) => page.id === activePageId) || pages[0];

  const editor = useEditor(
    {
      extensions: [StarterKit],
      content: activePage.content,
      editable: true,
      onUpdate: ({ editor: currentEditor }) => {
        const html = currentEditor.getHTML();
        setPages((currentPages) =>
          currentPages.map((page) => (page.id === activePageId ? { ...page, content: html, updated: "Just now" } : page))
        );
      },
      onFocus: ({ editor: currentEditor }) => setActiveEditor(currentEditor),
    },
    [activePageId]
  );

  const providerValue = useMemo(() => ({ activeEditor, setActiveEditor }), [activeEditor]);

  const addPage = () => {
    const nextPage = {
      id: `page-${Date.now()}`,
      icon: "📄",
      title: `Untitled ${pages.length + 1}`,
      updated: "Just now",
      favorite: false,
      content: "<h1>Untitled</h1><p>Start writing...</p>",
    };
    setPages((currentPages) => [...currentPages, nextPage]);
    setActivePageId(nextPage.id);
  };

  return (
    <ActiveEditorContext.Provider value={providerValue}>
      <div className="notion-app-shell">
        <aside className="notion-sidebar">
          <div className="workspace-switcher"><span>◆</span> Acme Workspace</div>
          <button className="search-button">🔎 Search</button>
          <button className="new-page-button" onClick={addPage}>+ New page</button>
          <nav aria-label="Workspace pages">
            {pages.map((page) => (
              <button
                key={page.id}
                className={`page-link ${page.id === activePageId ? "active" : ""}`}
                onClick={() => setActivePageId(page.id)}
              >
                <span>{page.icon}</span>
                <span>{page.title}</span>
                {page.favorite && <small>★</small>}
              </button>
            ))}
          </nav>
        </aside>

        <main className="notion-page">
          <header className="page-topbar">
            <span>{activePage.icon} {activePage.title}</span>
            <div><button>Share</button><button>⋯</button></div>
          </header>

          <section className="page-hero">
            <p className="eyebrow">Notion clone prototype</p>
            <h1>All-in-one docs, wiki, projects, and draggable tables</h1>
            <p>This app recreates the core Notion experience: pages, rich text blocks, formatting, search affordances, sharing controls, comments-ready metadata, and inline editable database tables.</p>
          </section>

          <section className="block-palette" aria-label="Available Notion-style blocks">
            {blockTypes.map((block) => (
              <article key={block.label}>
                <strong>{block.icon}</strong>
                <div><b>{block.label}</b><span>{block.description}</span></div>
              </article>
            ))}
          </section>

          <div className="editor-toolbar" aria-label="Rich text toolbar">
            <button onClick={() => editor?.chain().focus().toggleBold().run()} className={editor?.isActive("bold") ? "active" : ""}>Bold</button>
            <button onClick={() => editor?.chain().focus().toggleItalic().run()} className={editor?.isActive("italic") ? "active" : ""}>Italic</button>
            <button onClick={() => editor?.chain().focus().toggleBulletList().run()}>Bullets</button>
            <button onClick={() => editor?.chain().focus().toggleOrderedList().run()}>Numbers</button>
            <button disabled title="Task-list extension can be enabled next">Tasks</button>
            <button onClick={() => editor?.chain().focus().setHorizontalRule().run()}>Divider</button>
          </div>

          <EditorContent editor={editor} className="notion-editor" />
          <NotionTable table={table} onChange={setTable} />

          <section className="browser-test-guide" aria-label="Browser-only test guide">
            <div>
              <span className="eyebrow">Browser QA</span>
              <h2>Test this without terminal commands</h2>
              <p>If the app is already deployed or running, you can validate the whole prototype directly in your browser with this checklist.</p>
            </div>
            <ol>
              {browserTestSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </main>
      </div>
    </ActiveEditorContext.Provider>
  );
};

export default TableEditor;
