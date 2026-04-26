// src/pages/Index.tsx
import { useState } from "react";

type Book = { id: number; title: string; author: string; owner: string; status: "available" | "requested" };
type View = "list" | "form" | "mine";

const seed: Book[] = [
  { id: 1, title: "The Pragmatic Programmer", author: "Hunt", owner: "Alice", status: "available" },
  { id: 2, title: "Clean Code", author: "Martin", owner: "Bob", status: "available" },
];

const Index = () => {
  const [books, setBooks] = useState<Book[]>(seed);
  const [view, setView] = useState<View>("list");
  const [editing, setEditing] = useState<Book | null>(null);
  const [form, setForm] = useState({ title: "", author: "", owner: "" });

  const reset = () => { setForm({ title: "", author: "", owner: "" }); setEditing(null); };

  const save = () => {
    if (!form.title || !form.author || !form.owner) return;
    if (editing) {
      setBooks(books.map(b => b.id === editing.id ? { ...b, ...form } : b));
    } else {
      setBooks([...books, { id: Date.now(), ...form, status: "available" }]);
    }
    reset(); setView("list");
  };

  const edit = (b: Book) => { setEditing(b); setForm({ title: b.title, author: b.author, owner: b.owner }); setView("form"); };
  const del = (id: number) => setBooks(books.filter(b => b.id !== id));
  const toggle = (id: number) => setBooks(books.map(b => b.id === id ? { ...b, status: b.status === "available" ? "requested" : "available" } : b));

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1 style={{ borderBottom: "1px solid #ccc", paddingBottom: 10 }}>Books Exchange</h1>
      <nav style={{ marginBottom: 20 }}>
        <button onClick={() => { reset(); setView("list"); }} style={{ marginRight: 8 }}>All Books</button>
        <button onClick={() => { reset(); setView("form"); }} style={{ marginRight: 8 }}>Add Book</button>
        <button onClick={() => setView("mine")}>Requested</button>
      </nav>

      {view === "list" && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={th}>Title</th><th style={th}>Author</th><th style={th}>Owner</th><th style={th}>Status</th><th style={th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(b => (
              <tr key={b.id}>
                <td style={td}>{b.title}</td>
                <td style={td}>{b.author}</td>
                <td style={td}>{b.owner}</td>
                <td style={td}>{b.status}</td>
                <td style={td}>
                  <button onClick={() => toggle(b.id)} style={{ marginRight: 4 }}>{b.status === "available" ? "Request" : "Cancel"}</button>
                  <button onClick={() => edit(b)} style={{ marginRight: 4 }}>Edit</button>
                  <button onClick={() => del(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {view === "form" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400 }}>
          <h2>{editing ? "Edit Book" : "Add Book"}</h2>
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inp} />
          <input placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} style={inp} />
          <input placeholder="Owner" value={form.owner} onChange={e => setForm({ ...form, owner: e.target.value })} style={inp} />
          <div>
            <button onClick={save} style={{ marginRight: 8 }}>Save</button>
            <button onClick={() => { reset(); setView("list"); }}>Cancel</button>
          </div>
        </div>
      )}

      {view === "mine" && (
        <ul>
          {books.filter(b => b.status === "requested").map(b => (
            <li key={b.id}>{b.title} by {b.author} (owner: {b.owner})</li>
          ))}
          {books.filter(b => b.status === "requested").length === 0 && <p>No requested books.</p>}
        </ul>
      )}
    </div>
  );
};

const th: React.CSSProperties = { textAlign: "left", padding: 8, border: "1px solid #ddd" };
const td: React.CSSProperties = { padding: 8, border: "1px solid #ddd" };
const inp: React.CSSProperties = { padding: 6, border: "1px solid #ccc", borderRadius: 4 };

export default Index;
