import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { LayoutDashboard, CalendarDays, Monitor, Users, Search, Check, X, RefreshCw, Menu } from 'lucide-react';

const API = 'http://localhost:5000/api';
export default function App() {
  const [page,setPage] = useState('Dashboard');
  const [bookings,setBookings] = useState([]);
  const [resources,setResources] = useState([]);
  const [users,setUsers] = useState([]);
  const [stats,setStats] = useState({bookings:0,resources:0,users:0,pending:0});
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('All');

  async function loadAll() {
    setLoading(true); setError('');
    try {
      const [b,r,u,d] = await Promise.all([
        axios.get(`${API}/bookings`), axios.get(`${API}/resources`),
        axios.get(`${API}/users`), axios.get(`${API}/dashboard`)
      ]);
      setBookings(b.data.bookings || []); setResources(r.data.resources || []);
      setUsers(u.data.users || []); setStats(d.data.stats || stats);
    } catch(e) {
      setError(e.response?.data?.message || 'Cannot connect to backend. Start backend and check MySQL settings.');
    } finally { setLoading(false); }
  }
  useEffect(()=>{loadAll();},[]);
  async function updateStatus(id,status) {
    try { await axios.patch(`${API}/bookings/${id}/status`,{status}); await loadAll(); }
    catch(e) { setError(e.response?.data?.message || 'Could not update booking'); }
  }
  const visibleBookings = useMemo(()=>bookings.filter(b=>{
    const q=search.toLowerCase();
    const matches=[b.full_name,b.purpose,b.resources,String(b.booking_id)].some(x=>String(x||'').toLowerCase().includes(q));
    return matches && (filter==='All' || b.booking_status===filter);
  }),[bookings,search,filter]);
  const nav=[['Dashboard',LayoutDashboard],['Bookings',CalendarDays],['Resources',Monitor],['Users',Users]];
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon">SC</div><div><b>Smart Campus</b><small>Booking Management</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      {nav.map(([name,Icon])=><button key={name} className={`nav-btn ${page===name?'active':''}`} onClick={()=>setPage(name)}><Icon size={18}/>{name}</button>)}
      <div className="side-note"><div className="dot"/> System Online UI</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">SMART CAMPUS / {page.toUpperCase()}</div><h1>{page}</h1></div><button className="refresh" onClick={loadAll}><RefreshCw size={16}/> Refresh</button></header>
      {error && <div className="error"><b>Connection issue:</b> {error}</div>}
      {page==='Dashboard' && <><section className="welcome"><div><span className="pill">CAMPUS RESOURCE PORTAL</span><h2>Welcome to your campus hub ✨</h2><p>Manage rooms, labs and campus bookings in one place.</p></div><CalendarDays size={54}/></section>
        <section className="stats">
          {[[CalendarDays,'Total Bookings',stats.bookings,'pink'],[Monitor,'Resources',stats.resources,'purple'],[Users,'Registered Users',stats.users,'blue'],[CalendarDays,'Pending Requests',stats.pending,'orange']].map(([I,l,v,c])=><div className="stat" key={l}><div className={`stat-icon ${c}`}><I size={20}/></div><span>{l}</span><strong>{v}</strong></div>)}
        </section>
        <section className="panel"><div className="panel-head"><div><h3>Recent Bookings</h3><p>Latest campus resource requests</p></div><button className="text-btn" onClick={()=>setPage('Bookings')}>View all →</button></div><BookingTable rows={bookings.slice(0,6)} updateStatus={updateStatus}/></section>
      </>}
      {page==='Bookings' && <section className="panel"><div className="panel-head"><div><h3>All Bookings</h3><p>{bookings.length} booking records</p></div></div>
        <div className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search name, purpose, resource..." value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Pending</option><option>Approved</option><option>Rejected</option><option>Cancelled</option></select></div>
        <BookingTable rows={visibleBookings} updateStatus={updateStatus}/></section>}
      {page==='Resources' && <section className="panel"><div className="panel-head"><div><h3>Campus Resources</h3><p>{resources.length} available records</p></div></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Resource</th><th>Code</th><th>Type</th><th>Location</th><th>Capacity</th><th>Status</th></tr></thead><tbody>{resources.map(r=><tr key={r.resource_id}><td>#{r.resource_id}</td><td><b>{r.resource_name}</b></td><td>{r.resource_code}</td><td>{r.type_name}</td><td>{r.location_name}</td><td>{r.capacity}</td><td><span className="status approved">{r.resource_status}</span></td></tr>)}</tbody></table></div></section>}
      {page==='Users' && <section className="panel"><div className="panel-head"><div><h3>Registered Users</h3><p>{users.length} user records</p></div></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Full Name</th><th>Email</th><th>Role</th></tr></thead><tbody>{users.map(u=><tr key={u.user_id}><td>#{u.user_id}</td><td><b>{u.full_name}</b></td><td>{u.email}</td><td><span className="role">{u.user_role}</span></td></tr>)}</tbody></table></div></section>}
      {loading && <div className="loading">Loading data…</div>}
      <footer>© 2026 Smart Campus Booking Management System <span>Built with React · Express · MySQL</span></footer>
    </main>
  </div>;
}
function BookingTable({rows,updateStatus}) {
 return <div className="table-wrap"><table><thead><tr><th>Booking ID</th><th>Requested By</th><th>Date & Time</th><th>Resource</th><th>Purpose</th><th>Status</th><th>Action</th></tr></thead><tbody>
 {rows.length===0?<tr><td colSpan="7" className="empty">No bookings found.</td></tr>:rows.map(b=><tr key={b.booking_id}><td><b>BK-{String(b.booking_id).padStart(3,'0')}</b></td><td>{b.full_name||`User ${b.user_id}`}</td><td>{String(b.booking_date).slice(0,10)}<small className="sub">{String(b.start_time).slice(0,5)} – {String(b.end_time).slice(0,5)}</small></td><td>{b.resources||'—'}</td><td className="purpose">{b.purpose}</td><td><span className={`status ${String(b.booking_status).toLowerCase()}`}>{b.booking_status}</span></td><td>{b.booking_status==='Pending'?<div className="actions"><button title="Approve" className="approve" onClick={()=>updateStatus(b.booking_id,'Approved')}><Check size={15}/></button><button title="Reject" className="reject" onClick={()=>updateStatus(b.booking_id,'Rejected')}><X size={15}/></button></div>:<span className="muted">—</span>}</td></tr>)}</tbody></table></div>;
}
