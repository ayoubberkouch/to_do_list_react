import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("Home");
  const [tache, setTache] = useState("");
  const [taches, setTaches] = useState([]);

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  const ajouterTache = () => {
    if (tache.trim() !== "") {
      setTaches([
        ...taches,
        { id: Date.now(), nom: tache, terminee: false }
      ]);
      setTache("");
    }
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter((t) => t.id !== id));
  };

  const terminerTache = (id) => {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, terminee: !t.terminee } : t
      )
    );
  };

  const restantes = taches.filter((t) => !t.terminee).length;

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>My Tasks</h2>

        <button onClick={() => setPage("Home")}>
          🏠 Home
        </button>

        <button onClick={() => setPage("Tasks")}>
          📋 Tasks
        </button>

        <button onClick={() => setPage("About")}>
          ℹ️ About
        </button>

        <button className="theme" onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </aside>

      <main className="content">

        {page === "Home" && (
          <div>
            <h1>Welcome to My Tasks!</h1>
            <p>Organise your day and manage your tasks easily.</p>
            <h3>You have {restantes} tasks remaining.</h3>
            <button onClick={() => setPage("Tasks")}>
              Go to my tasks
            </button>
          </div>
        )}

        {page === "Tasks" && (
          <div>
            <h1>My To-Do List</h1>
            <p>Tasks remaining: {restantes}</p>

            <div className="form">
              <input
                type="text"
                placeholder="Enter a task..."
                value={tache}
                onChange={(e) => setTache(e.target.value)}
              />

              <button onClick={ajouterTache}>Add</button>
            </div>

            <div className="liste">
              {taches.map((t) => (
                <div className="task" key={t.id}>
                  <span className={t.terminee ? "done" : ""}>
                    {t.nom}
                  </span>

                  <div>
                    <button onClick={() => terminerTache(t.id)}>
                      {t.terminee ? "Undo" : "Done"}
                    </button>

                    <button onClick={() => supprimerTache(t.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === "About" && (
          <div>
            <h1>About Us</h1>
            <p>
              My Tasks is a simple application designed to help
              you organise your daily activities.
            </p>
            <p>
              You can add, complete and delete your tasks.
            </p>
          </div>
        )}

      </main>

    </div>
  );
}

export default App;

