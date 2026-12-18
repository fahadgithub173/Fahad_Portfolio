import {useEffect,useState} from 'react'
import {Code2,Menu,X,ArrowUpRight,Download} from 'lucide-react'
import {nav,profile,tech} from './data'
export function Nav(){
const [open,setOpen]=useState(false),[active,setActive]=useState('home')
useEffect(()=>{const f=()=>{let c='home';nav.forEach(n=>{const e=document.getElementById(n.toLowerCase());if(e&&e.getBoundingClientRect().top<200)c=n.toLowerCase()});if(innerHeight+scrollY>=document.body.scrollHeight-4)c='contact';setActive(c)};addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
return <header className="fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-[#050816]/90 backdrop-blur"><nav className="wrap flex h-[72px] items-center justify-between">
<a href="#home" className="flex items-center gap-2 text-sm font-bold"><Code2 className="text-violet-400"/>{profile.name}</a>
<ul className={`${open?'flex':'hidden'} absolute inset-x-0 top-[72px] flex-col gap-5 bg-[#050816] p-6 text-sm lg:static lg:flex lg:flex-row lg:gap-8 lg:p-0`}>
{nav.map(n=><li key={n}><a onClick={()=>setOpen(false)} href={'#'+n.toLowerCase()} className={`border-b-2 pb-2 ${active===n.toLowerCase()?'border-violet-500 text-white':'border-transparent text-slate-400'}`}>{n}</a></li>)}</ul>
<div className="flex items-center gap-3"><a href="#contact" className="btn pri !px-3 !py-2">Hire Me <ArrowUpRight size={16}/></a>
<button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></div></nav></header>}
export function Hero(){return <section id="home" className="wrap grid items-center gap-8 pt-28 md:grid-cols-2 lg:min-h-screen">
<div className="pb-10"><span className="tag">ASPIRING SOFTWARE ENGINEER</span>
<h1 className="mt-5 text-5xl font-bold md:text-6xl">Hi, I’m <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">{profile.first}</span></h1>
<p className="mt-3 text-2xl font-semibold md:text-3xl">I build digital experiences for the web.</p>
<p className="mt-5 max-w-xl text-base leading-7 text-slate-300">I'm a Computer Science student passionate about software development, modern web technologies, and building innovative digital solutions. I enjoy transforming ideas into functional, user-friendly applications.</p>
<div className="mt-6 flex flex-wrap gap-3"><a href="#projects" className="btn pri">View My Work <ArrowUpRight size={16}/></a><a href={profile.cv} download className="btn out">Download CV <Download size={16}/></a></div>
<p className="mt-8 text-xs text-slate-400">TECHNOLOGIES I WORK WITH</p>
<ul className="mt-3 flex flex-wrap gap-4">{tech.map(([n,s,c])=><li key={n} title={n} aria-label={n} style={{background:c}} className="grid h-9 w-9 place-items-center rounded-lg text-sm font-bold">{s}</li>)}</ul></div>
<div className="relative mx-auto w-full max-w-md self-end lg:max-w-[28rem]">
<div className="absolute left-6 right-6 top-4 aspect-square rounded-full bg-gradient-to-br from-violet-500 to-indigo-950 shadow-[0_0_90px_#7c3aed66]"/>
<div aria-hidden className="absolute right-0 top-0 h-20 w-20 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:10px_10px]"/>
<img src={profile.photo} alt={`Portrait of ${profile.name}`} className="relative mx-auto aspect-[4/5] w-full object-cover object-bottom"/>
<svg aria-hidden viewBox="0 0 60 80" className="absolute bottom-8 left-0 w-14 fill-none stroke-slate-300"><path d="M50 75C0 80 5 35 25 45S5 65 8 35 30 8 45 6M36 2l10 4-7 8"/></svg>
<pre className="glass float absolute right-0 top-32 !bg-[#0b1024]/90 p-4 text-[0.7rem] leading-5 text-violet-300">{`</> Code\nconst developer = {\n  name: "Fahad",\n  skills: ["HTML", "CSS",\n    "JavaScript"],\n  goal: "Build for the web"\n};`}</pre></div></section>}
