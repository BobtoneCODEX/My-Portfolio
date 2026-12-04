import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Smartphone, ExternalLink } from "lucide-react";
import { isSupabaseConfigured, supabase } from "./lib/supabase";

type Profile = { full_name: string; title: string; intro: string; location: string; email: string; availability: string; about: string; github_url: string; linkedin_url: string; x_url: string; cv_url: string };
type Project = { id: string; name: string; slug: string; description: string; category: string; technologies: string[]; github_url: string; demo_url: string; thumbnail_url: string; featured: boolean };
type Skill = { id: string; name: string; category: string; description?: string };

const fallbackProfile: Profile = {
  full_name: "Eziwho Bobmanuel Hanacho", title: "Software Engineer · Flutter Developer",
  intro: "I build thoughtful digital products, from mobile experiences to the systems behind them.",
  location: "Nigeria", email: "", availability: "Open to opportunities",
  about: "I’m a software developer focused on building useful, reliable digital experiences. I enjoy turning real problems into clear product experiences and continuously strengthening my engineering foundations.",
  github_url: "https://github.com/BobtoneCODEX", linkedin_url: "https://www.linkedin.com/in/eziwho",
  x_url: "https://x.com/BEziwho58059", cv_url: ""
};
const fallbackProjects: Project[] = [
  { id:"quote-cache", name:"Quote Cache", slug:"quote-cache", description:"A quote app that retrieves content from an API and handles slow or unavailable responses with a timeout and cache-friendly experience.", category:"Mobile Development", technologies:["Flutter","Dart","REST API"], github_url:"https://github.com/BobtoneCODEX/quote-cachetimeout", demo_url:"", thumbnail_url:"", featured:true },
  { id:"newsflow", name:"NewsFlow", slug:"newsflow", description:"A news headlines application built around API-driven content and Riverpod state management.", category:"Mobile Development", technologies:["Flutter","Dart","Riverpod","REST API"], github_url:"", demo_url:"", thumbnail_url:"", featured:true },
  { id:"snapcloud", name:"SnapCloud", slug:"snapcloud", description:"A small image-upload project that sends selected images to Cloudinary and returns a hosted image URL.", category:"Mobile Development", technologies:["Flutter","Dart","Cloudinary","HTTP"], github_url:"https://github.com/BobtoneCODEX/mini-product-manager", demo_url:"", thumbnail_url:"", featured:true }
];
const fallbackSkills: Skill[] = [
  {id:"flutter",name:"Flutter",category:"Mobile Development"},{id:"dart",name:"Dart",category:"Programming Languages"},
  {id:"riverpod",name:"Riverpod",category:"Frameworks & Libraries"},{id:"firebase",name:"Firebase",category:"Backend & Database"},
  {id:"supabase",name:"Supabase",category:"Backend & Database"},{id:"git",name:"Git & GitHub",category:"Development Tools"},
  {id:"figma",name:"Figma",category:"Design & Collaboration"}
];

function PublicPortfolio() {
  const [profile,setProfile] = useState<Profile>(fallbackProfile);
  const [projects,setProjects] = useState<Project[]>(fallbackProjects);
  const [skills,setSkills] = useState<Skill[]>(fallbackSkills);
  const [menuOpen,setMenuOpen] = useState(false);
  const [status,setStatus] = useState("Loading portfolio");
  useEffect(() => {
    if (!supabase) { setStatus("Preview content · connect Supabase to manage this portfolio"); return; }
    let active = true;
    Promise.all([
      supabase.from("profiles").select("*").limit(1).maybeSingle(),
      supabase.from("projects").select("*").eq("published",true).order("sort_order"),
      supabase.from("skills").select("*").order("sort_order")
    ]).then(([p,pr,s]) => {
      if (!active) return;
      if (p.data) setProfile({...fallbackProfile,...p.data});
      if (pr.data?.length) setProjects(pr.data as Project[]);
      if (s.data?.length) setSkills(s.data as Skill[]);
      setStatus("Content loaded");
    }).catch(() => setStatus("Showing preview content"));
    return () => { active = false; };
  },[]);
  const nav = [["About","#about"],["Skills","#skills"],["Projects","#projects"],["Contact","#contact"]];
  return <div className="site-shell">
    <header className="topbar"><a className="wordmark" href="#home">EB<span>.</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a></nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <main id="home">
      <section className="hero section-wrap">
        <div className="eyebrow"><span className="live-dot"/> {profile.availability || "Available for opportunities"} <span className="eyebrow-line"/></div>
        <p className="hero-kicker">SOFTWARE ENGINEER / NIGERIA</p>
        <h1>{profile.full_name}<span className="hero-period">.</span></h1>
        <h2>{profile.title}</h2>
        <p className="hero-copy">{profile.intro}</p>
        <div className="hero-actions"><a className="button button-light" href="#projects">Explore projects <ArrowUpRight size={16}/></a><a className="button button-quiet" href="#contact">Get in touch <ArrowDownRight size={16}/></a></div>
        <div className="hero-bottom"><span>BASED IN {profile.location.toUpperCase()}</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="about-section section-wrap" id="about"><div className="section-label">01 / ABOUT</div><div className="about-content"><h2>Building with <span>purpose.</span></h2><p>{profile.about}</p><div className="about-links"><a href={profile.github_url} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin_url} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href={profile.x_url} target="_blank" rel="noreferrer">X <ArrowUpRight size={13}/></a></div></div></section>
      <section className="skills-section section-wrap" id="skills"><div className="section-label">02 / TOOLKIT</div><div className="section-heading"><h2>Tools I work with</h2><p>A growing toolkit for solving product and engineering problems.</p></div><div className="skills-grid">{skills.map(skill=><div className="skill-item" key={skill.id}><Code2 size={16}/><span>{skill.name}</span><small>{skill.category}</small></div>)}</div></section>
      <section className="projects-section section-wrap" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-heading"><h2>Projects in practice<span>.</span></h2><p>A selection of experiments and applications built while learning and applying software engineering concepts.</p></div><div className="projects-grid">{projects.map((project,i)=><article className="project-card" key={project.id}><div className="project-visual"><span>0{i+1}</span><Layers3 size={30}/><span className="project-category">{project.category}</span></div><div className="project-meta"><div><h3>{project.name}</h3><p>{project.description}</p></div><a href={project.github_url || project.demo_url || "#contact"} aria-label={"Open "+project.name} target={project.github_url||project.demo_url?"_blank":undefined} rel="noreferrer"><ArrowUpRight size={18}/></a></div><div className="tag-row">{(project.technologies||[]).map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></section>
      <section className="contact-section section-wrap" id="contact"><div className="section-label">04 / CONTACT</div><div className="contact-inner"><div><h2>Have a good problem?<br/><span>Let’s talk.</span></h2><p>For opportunities, collaborations, or product conversations, reach out.</p></div><div className="contact-actions">{profile.email && <a href={"mailto:"+profile.email}><Mail size={17}/>{profile.email}<ArrowUpRight size={14}/></a>}<a href={profile.github_url} target="_blank" rel="noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={14}/></a><a href={profile.linkedin_url} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn<ArrowUpRight size={14}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><span>© {new Date().getFullYear()} {profile.full_name}</span><span>{status}</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}

function Admin() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [user,setUser]=useState<any>(null); const [projects,setProjects]=useState<Project[]>([]);
  const [name,setName]=useState(""); const [description,setDescription]=useState(""); const [message,setMessage]=useState("");
  useEffect(()=>{ if(!supabase)return; supabase.auth.getSession().then(({data})=>setUser(data.session?.user??null)); const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null)); return ()=>subscription.unsubscribe(); },[]);
  const load=async()=>{if(!supabase)return;const {data,error}=await supabase.from("projects").select("*").order("sort_order");if(error)setMessage(error.message);else setProjects((data||[]) as Project[]);};
  useEffect(()=>{if(user)void load();},[user]);
  const signIn=async(e:React.FormEvent)=>{e.preventDefault();if(!supabase)return;const {error}=await supabase.auth.signInWithPassword({email,password});setMessage(error?.message||"Signed in.");};
  const addProject=async(e:React.FormEvent)=>{e.preventDefault();if(!supabase)return;const {error}=await supabase.from("projects").insert({name,slug:name.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-"),description,technologies:[],published:false,featured:false,sort_order:projects.length});setMessage(error?.message||"Draft project created.");setName("");setDescription("");void load();};
  if(!isSupabaseConfigured)return <div className="admin-screen"><div className="admin-panel"><Link to="/" className="back-link">← Back to portfolio</Link><h1>Admin setup</h1><p>Add your Supabase project URL and anon key to a local <code>.env</code> file, then run the SQL migration in <code>supabase/schema.sql</code>.</p><p className="notice">The admin area is not connected yet. No credentials are stored in this repository.</p></div></div>;
  return <div className="admin-screen"><div className="admin-panel"><Link to="/" className="back-link">← View portfolio</Link><div className="admin-top"><span className="admin-mark">EB.</span><span>CONTENT MANAGEMENT</span></div>{!user?<><h1>Admin sign in</h1><p>Sign in with the administrator account created in Supabase.</p><form onSubmit={signIn} className="admin-form"><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="button button-light">Sign in <ArrowUpRight size={15}/></button></form></>:<><div className="admin-heading"><div><h1>Projects</h1><p>Manage unpublished drafts and published work.</p></div><button className="button button-quiet" onClick={()=>supabase?.auth.signOut()}>Sign out</button></div><form onSubmit={addProject} className="admin-form"><label>Project name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Short description<textarea value={description} onChange={e=>setDescription(e.target.value)} required rows={3}/></label><button className="button button-light">Create draft <ArrowUpRight size={15}/></button></form><div className="admin-list">{projects.map(p=><div className="admin-project" key={p.id}><div><strong>{p.name}</strong><small>{p.published?"Published":"Draft"}</small></div><button onClick={async()=>{const {error}=await supabase!.from("projects").delete().eq("id",p.id);setMessage(error?.message||"Project deleted.");void load();}}>Delete</button></div>)}</div></>}{message&&<p className="admin-message">{message}</p>}</div></div>;
}

export default function App(){return <Routes><Route path="/" element={<PublicPortfolio/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<PublicPortfolio/>}/></Routes>;}