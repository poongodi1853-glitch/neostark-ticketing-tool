import { useMemo, useState } from "react";

const starterTickets = [
  { id: 1048, title: "Unable to reset my password", category: "Account", priority: "High", status: "Open", requester: "Aarav Kumar", date: "Today", description: "The password reset link is not arriving in my inbox." },
  { id: 1047, title: "Payment receipt required", category: "Billing", priority: "Medium", status: "In Progress", requester: "Meera S", date: "Yesterday", description: "Please share the receipt for my recent payment." },
  { id: 1046, title: "Dashboard is loading slowly", category: "Technical", priority: "Low", status: "Closed", requester: "Rahul M", date: "Dec 22", description: "The dashboard takes a long time to load." },
  { id: 1045, title: "Update registered email address", category: "Account", priority: "Medium", status: "Open", requester: "Divya R", date: "Dec 21", description: "I need help changing the email address on my account." }
];

const statusClass = (value) => value.toLowerCase().replaceAll(" ", "-");

export default function App() {
  const [tickets, setTickets] = useState(() => {
    try { return JSON.parse(localStorage.getItem("helpdesk-tickets")) || starterTickets; }
    catch { return starterTickets; }
  });
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", requester: "", category: "Technical", priority: "Medium", description: "" });

  const saveTickets = (next) => {
    setTickets(next);
    localStorage.setItem("helpdesk-tickets", JSON.stringify(next));
  };

  const visibleTickets = useMemo(() => tickets.filter((ticket) => {
    const matchesQuery = `${ticket.title} ${ticket.requester} ${ticket.id}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || ticket.status === filter;
    return matchesQuery && matchesFilter;
  }), [tickets, query, filter]);

  const counts = {
    total: tickets.length,
    open: tickets.filter(t => t.status === "Open").length,
    progress: tickets.filter(t => t.status === "In Progress").length,
    closed: tickets.filter(t => t.status === "Closed").length
  };

  function createTicket(event) {
    event.preventDefault();
    const nextTicket = {
      id: Math.max(1044, ...tickets.map(t => Number(t.id))) + 1,
      ...form,
      status: "Open",
      date: "Just now"
    };
    saveTickets([nextTicket, ...tickets]);
    setForm({ title: "", requester: "", category: "Technical", priority: "Medium", description: "" });
    setShowForm(false);
    setSelected(nextTicket);
  }

  function updateStatus(id, status) {
    const next = tickets.map(t => t.id === id ? { ...t, status } : t);
    saveTickets(next);
    setSelected(next.find(t => t.id === id));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">H</span><span>HelpDesk</span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          <button className="nav-item active"><span>▦</span> Tickets <span className="nav-count">{tickets.length}</span></button>
          <button className="nav-item" onClick={() => { setFilter("Open"); setSelected(null); }}><span>◷</span> Open tickets</button>
          <button className="nav-item" onClick={() => { setFilter("Closed"); setSelected(null); }}><span>✓</span> Resolved</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">?</div><strong>Need a hand?</strong><p>Manage and track every customer request in one place.</p></div>
          <div className="profile"><div className="avatar">AD</div><div><strong>Admin User</strong><small>Support team</small></div><span className="more">•••</span></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Tickets</strong></div>
          <div className="top-actions"><span className="online-dot"></span><span className="top-label">System operational</span><div className="avatar small">AD</div></div>
        </header>

        <section className="page-heading">
          <div><p className="eyebrow">CUSTOMER SUPPORT</p><h1>Tickets</h1><p className="subtitle">Keep track of customer requests and support conversations.</p></div>
          <button className="primary-btn" onClick={() => setShowForm(true)}><span>＋</span> Create ticket</button>
        </section>

        <section className="stats-grid">
          <Stat label="Total tickets" value={counts.total} icon="▤" tone="blue" />
          <Stat label="Open" value={counts.open} icon="◷" tone="orange" />
          <Stat label="In progress" value={counts.progress} icon="↻" tone="purple" />
          <Stat label="Resolved" value={counts.closed} icon="✓" tone="green" />
        </section>

        <section className="ticket-panel">
          <div className="panel-heading"><div><h2>All tickets</h2><p>View and manage your support requests</p></div><span className="ticket-total">{visibleTickets.length} tickets</span></div>
          <div className="toolbar">
            <div className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tickets..." /></div>
            <select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by status">
              <option>All</option><option>Open</option><option>In Progress</option><option>Closed</option>
            </select>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>TICKET</th><th>REQUESTER</th><th>CATEGORY</th><th>PRIORITY</th><th>STATUS</th><th>DATE</th><th></th></tr></thead>
              <tbody>
                {visibleTickets.map(ticket => <tr key={ticket.id} onClick={() => setSelected(ticket)}>
                  <td><div className="ticket-title"><span className="ticket-id">#{ticket.id}</span><strong>{ticket.title}</strong></div></td>
                  <td>{ticket.requester}</td><td>{ticket.category}</td>
                  <td><span className={`priority ${ticket.priority.toLowerCase()}`}><i></i>{ticket.priority}</span></td>
                  <td><span className={`status ${statusClass(ticket.status)}`}>{ticket.status}</span></td>
                  <td className="date-cell">{ticket.date}</td><td className="row-arrow">›</td>
                </tr>)}
                {visibleTickets.length === 0 && <tr><td colSpan="7" className="empty-state">No tickets found. Try another search or create a ticket.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="panel-footer">Showing <strong>{visibleTickets.length}</strong> of <strong>{tickets.length}</strong> tickets</div>
        </section>
        <footer>© 2026 HelpDesk <span>Built for better support experiences.</span></footer>
      </main>

      {showForm && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setShowForm(false)}>
        <form className="modal" onSubmit={createTicket}>
          <div className="modal-head"><div><p className="eyebrow">NEW REQUEST</p><h2>Create a ticket</h2></div><button type="button" className="close-btn" onClick={() => setShowForm(false)}>×</button></div>
          <label>Ticket title<input required maxLength="90" value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="Briefly describe the issue" /></label>
          <label>Requester name<input required value={form.requester} onChange={e => setForm({...form, requester:e.target.value})} placeholder="Customer name" /></label>
          <div className="form-row"><label>Category<select value={form.category} onChange={e => setForm({...form, category:e.target.value})}><option>Technical</option><option>Account</option><option>Billing</option><option>General</option></select></label>
          <label>Priority<select value={form.priority} onChange={e => setForm({...form, priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label></div>
          <label>Description<textarea required rows="4" value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Add details about the request..." /></label>
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit">Create ticket</button></div>
        </form>
      </div>}

      {selected && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}>
        <section className="modal detail-modal">
          <div className="modal-head"><div><p className="eyebrow">TICKET DETAILS · #{selected.id}</p><h2>{selected.title}</h2></div><button className="close-btn" onClick={() => setSelected(null)}>×</button></div>
          <div className="detail-tags"><span className={`status ${statusClass(selected.status)}`}>{selected.status}</span><span className={`priority ${selected.priority.toLowerCase()}`}><i></i>{selected.priority} priority</span></div>
          <div className="detail-grid"><div><small>REQUESTER</small><strong>{selected.requester}</strong></div><div><small>CATEGORY</small><strong>{selected.category}</strong></div><div><small>CREATED</small><strong>{selected.date}</strong></div></div>
          <div className="description-box"><small>DESCRIPTION</small><p>{selected.description}</p></div>
          <label>Update status<select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}><option>Open</option><option>In Progress</option><option>Closed</option></select></label>
          <div className="modal-actions"><button className="secondary-btn" onClick={() => setSelected(null)}>Close</button></div>
        </section>
      </div>}
    </div>
  );
}

function Stat({ label, value, icon, tone }) {
  return <div className="stat-card"><div><p>{label}</p><strong>{value}</strong></div><span className={`stat-icon ${tone}`}>{icon}</span></div>;
}