import React, { createContext, useContext, useState } from "react";
import { Routes, Route, Link, NavLink, Navigate, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "./api";

const AuthContext = createContext(null);
const categories = ["Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];
const icons = { "Women's Rights": "⚖️", "Government Schemes": "🌱", "Helplines": "☎️", "Support Organizations": "🤝" };
const useAuth = () => useContext(AuthContext);

function Layout({ children }) {
  const { admin, logout } = useAuth();
  return <><header className="topbar"><Link className="brand" to="/">Her<span>Support</span></Link>
    <nav><NavLink to="/">Home</NavLink><NavLink to="/resources">Resources</NavLink>
      {admin ? <><NavLink to="/admin">Dashboard</NavLink><button className="nav-button" onClick={logout}>Logout</button></> : <NavLink to="/admin/login">Admin</NavLink>}
    </nav></header>{children}<footer> <strong>HerSupport</strong><span>Reliable information. Stronger communities.</span><small>For emergencies in India, call 112. Verify service details with official sources.</small></footer></>;
}

function Home() {
  return <main><section className="hero"><div className="hero-copy"><p className="eyebrow">INFORMATION • AWARENESS • SUPPORT</p>
    <h1>Knowledge is a step toward <em>confidence.</em></h1>
    <p className="hero-text">Explore information about women's rights, government schemes, helplines and support organizations — all in one place.</p>
    <div className="actions"><Link className="btn primary" to="/resources">Explore resources</Link><a className="btn secondary" href="https://112.gov.in/" target="_blank" rel="noreferrer">Emergency help: 112</a></div></div>
    <div className="hero-art"><div className="art-circle">✿</div><div className="art-note"><b>Awareness matters</b><span>Find information. Know your options.</span></div></div></section>
    <section className="section"><div className="section-heading"><p className="eyebrow">FIND WHAT YOU NEED</p><h2>Explore by category</h2></div>
    <div className="category-grid">{categories.map(c=><Link className="category-card" key={c} to={`/resources?category=${encodeURIComponent(c)}`}><span className="category-icon">{icons[c]}</span><h3>{c}</h3><span className="arrow">Explore resources ↗</span></Link>)}</div></section>
    <section className="notice"><b>Need immediate emergency assistance?</b><p>In India, call 112 for emergency response. This portal is an information directory and does not replace emergency services or professional legal advice.</p></section>
  </main>;
}

function Resources() {
  const [items,setItems]=useState([]), [search,setSearch]=useState(""), [category,setCategory]=useState(new URLSearchParams(location.search).get("category")||""), [loading,setLoading]=useState(true), [error,setError]=useState("");
  React.useEffect(()=>{let active=true;setLoading(true);apiRequest(`/resources?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`).then(d=>{if(active)setItems(d)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[search,category]);
  return <main className="page"><div className="page-intro"><p className="eyebrow">RESOURCE DIRECTORY</p><h1>Explore support and information</h1><p>Search trusted starting points and check official sources for the latest details.</p></div>
    <div className="filters"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by resource title..." aria-label="Search by title"/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
    {loading?<p className="state">Loading resources…</p>:error?<p className="error">{error}</p>:items.length===0?<p className="state">No resources found. Try another search or category.</p>:
      <div className="resource-grid">{items.map(item=><article className="resource-card" key={item._id}><span className="tag">{icons[item.category]} {item.category}</span><h2>{item.title}</h2><p>{item.description.slice(0,145)}{item.description.length>145?"…":""}</p><Link to={`/resources/${item._id}`} className="text-link">View details ↗</Link></article>)}</div>}
  </main>;
}

function ResourceDetails() {
  const {id}=useParams(),[item,setItem]=useState(null),[error,setError]=useState("");
  React.useEffect(()=>{apiRequest(`/resources/${id}`).then(setItem).catch(e=>setError(e.message))},[id]);
  if(error)return <main className="page"><p className="error">{error}</p><Link to="/resources">← Back to resources</Link></main>;
  if(!item)return <main className="page"><p className="state">Loading…</p></main>;
  return <main className="page detail"><Link to="/resources" className="text-link">← All resources</Link><span className="tag">{icons[item.category]} {item.category}</span><h1>{item.title}</h1><p className="detail-description">{item.description}</p>
    {item.contactNumber&&<div className="detail-row"><b>Contact number</b><a href={`tel:${item.contactNumber}`}>{item.contactNumber}</a></div>}
    {item.websiteLink&&<div className="detail-row"><b>Official information</b><a href={item.websiteLink} target="_blank" rel="noreferrer">{item.websiteLink} ↗</a></div>}
    <div className="detail-row"><b>Date added</b><span>{new Date(item.dateAdded).toLocaleDateString()}</span></div>
    <p className="disclaimer">Please confirm current details, eligibility and availability with the official organization.</p></main>;
}

function Login() {
  const {login,admin}=useAuth(),navigate=useNavigate(),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  if(admin)return <Navigate to="/admin" replace/>;
  async function submit(e){e.preventDefault();setError("");setBusy(true);try{await login(email,password);navigate("/admin")}catch(err){setError(err.message)}finally{setBusy(false)}}
  return <main className="auth-wrap"><form className="form-card" onSubmit={submit}><p className="eyebrow">ADMINISTRATOR ACCESS</p><h1>Welcome back</h1><p>Sign in to manage portal resources.</p><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>{error&&<p className="error">{error}</p>}<button className="btn primary full" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form></main>;
}

function Protected({children}) { const {admin}=useAuth(); return admin?children:<Navigate to="/admin/login" replace/>; }

const emptyForm={title:"",category:categories[0],description:"",contactNumber:"",websiteLink:""};
function ResourceForm({initial,onSave,onCancel}) {
  const [form,setForm]=useState(initial||emptyForm),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  function change(e){setForm({...form,[e.target.name]:e.target.value})}
  async function submit(e){e.preventDefault();setError("");if(form.description.trim().length<20){setError("Description must contain at least 20 characters.");return}if(form.websiteLink&&!/^https?:\/\/.+\..+/.test(form.websiteLink)){setError("Enter a valid URL beginning with http:// or https://");return}setBusy(true);try{await onSave(form)}catch(err){setError(err.message)}finally{setBusy(false)}}
  return <form className="form-card wide" onSubmit={submit}><label>Resource title<input name="title" required maxLength="120" value={form.title} onChange={change}/></label><label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Description<textarea name="description" required minLength="20" rows="5" value={form.description} onChange={change}/><small>At least 20 characters.</small></label><label>Contact number (optional)<input name="contactNumber" value={form.contactNumber} onChange={change}/></label><label>Website link (optional)<input name="websiteLink" type="url" value={form.websiteLink} onChange={change} placeholder="https://example.org"/></label>{error&&<p className="error">{error}</p>}<div className="actions"><button className="btn primary" disabled={busy}>{busy?"Saving…":"Save resource"}</button><button type="button" className="btn secondary" onClick={onCancel}>Cancel</button></div></form>;
}

function Dashboard() {
  const [items,setItems]=useState([]),[error,setError]=useState(""),[editing,setEditing]=useState(null),[adding,setAdding]=useState(false),navigate=useNavigate();
  async function load(){try{setItems(await apiRequest("/resources"))}catch(e){setError(e.message)}}
  React.useEffect(()=>{load()},[]);
  async function save(data){if(editing)await apiRequest(`/resources/${editing._id}`,{method:"PUT",body:JSON.stringify(data)});else await apiRequest("/resources",{method:"POST",body:JSON.stringify(data)});setEditing(null);setAdding(false);await load()}
  async function remove(id){if(!confirm("Delete this resource?"))return;try{await apiRequest(`/resources/${id}`,{method:"DELETE"});await load()}catch(e){setError(e.message)}}
  if(adding||editing)return <main className="page"><h1>{editing?"Edit resource":"Add a resource"}</h1><ResourceForm initial={editing||emptyForm} onSave={save} onCancel={()=>{setEditing(null);setAdding(false)}}/></main>;
  return <main className="page"><div className="dashboard-head"><div><p className="eyebrow">ADMIN PANEL</p><h1>Resource dashboard</h1><p>Manage the information shown to visitors.</p></div><button className="btn primary" onClick={()=>setAdding(true)}>＋ Add resource</button></div>{error&&<p className="error">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Date added</th><th>Actions</th></tr></thead><tbody>{items.map(i=><tr key={i._id}><td>{i.title}</td><td>{i.category}</td><td>{new Date(i.dateAdded).toLocaleDateString()}</td><td className="table-actions"><button onClick={()=>setEditing(i)}>Edit</button><button className="delete" onClick={()=>remove(i._id)}>Delete</button></td></tr>)}</tbody></table>{items.length===0&&<p className="state">No resources yet. Add your first resource.</p>}</div></main>;
}

export default function App(){
  const [admin,setAdmin]=useState(()=>{try{return JSON.parse(localStorage.getItem("adminProfile"))}catch{return null}});
  async function login(email,password){const data=await apiRequest("/auth/login",{method:"POST",body:JSON.stringify({email,password})});localStorage.setItem("adminToken",data.token);localStorage.setItem("adminProfile",JSON.stringify(data.admin));setAdmin(data.admin)}
  function logout(){localStorage.removeItem("adminToken");localStorage.removeItem("adminProfile");setAdmin(null)}
  return <AuthContext.Provider value={{admin,login,logout}}><Layout><Routes><Route path="/" element={<Home/>}/><Route path="/resources" element={<Resources/>}/><Route path="/resources/:id" element={<ResourceDetails/>}/><Route path="/admin/login" element={<Login/>}/><Route path="/admin" element={<Protected><Dashboard/></Protected>}/><Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/></Routes></Layout></AuthContext.Provider>;
}
