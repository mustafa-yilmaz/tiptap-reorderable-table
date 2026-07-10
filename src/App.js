import React from "react";
import "./App.css";
import TableEditor from "./TableEditor";

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <strong>Notion Clone</strong>
        <span>Docs · Wiki · Projects · Reorderable Tables</span>
      </header>
      <TableEditor />
    </div>
  );
}

export default App;
