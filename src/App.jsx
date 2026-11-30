import {useState,useEffect,useLayoutEffect} from 'react';
import {PAGES} from './data/products';
import Home from './pages/Home';
import Drawer from './components/Drawer';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Deals from './pages/Deals';
import About from './pages/About';
import Footer from './components/Footer';

export default function App(){const ok=["home","shop","deals","about","cart","product"];const rd=()=>{const h=location.hash.slice(1);return ok.includes(h)?h:"home"};
const [r,setR]=useState(rd);const [sel,setSel]=useState(0);const [cat,setCat]=useState("");const [cart,setCart]=useState([]);const [q,setQ]=useState("");const [t,setT]=useState("");
useEffect(()=>{const f=()=>{setR(rd());window.scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
const toast=m=>{setT(m);setTimeout(()=>setT(""),1800)};const [dr,setDr]=useState(false);
useEffect(()=>{const f=()=>{document.querySelector("nav").classList.toggle("sc",scrollY>30);document.querySelector(".btt").classList.toggle("show",scrollY>500)};addEventListener("scroll",f);return()=>removeEventListener("scroll",f)},[]);
useLayoutEffect(()=>{let io;try{io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll(".sh,.feat,.sale,.news,.pro,.bn3,.gd,.xr,.csr,.cats,.grid,.ab,.faq,.brands,.cart,.pd,.gb").forEach(el=>{el.classList.add("rvl");io.observe(el)})}catch(e){}return()=>io&&io.disconnect()},[r]);
const go=(to,x)=>{if(to==="product")setSel(x);if(to==="shop")setCat(typeof x==="string"?x:"");location.hash=to;setR(to);window.scrollTo(0,0)};
const add=(id,n=1)=>{setCart(c=>c.find(i=>i.id===id)?c.map(i=>i.id===id?{...i,q:i.q+n}:i):[...c,{id,q:n}]);setDr(true)};
const count=cart.reduce((s,c)=>s+c.q,0);
return (<div>
<div className="top">☀ Summer Sale is Live! Up to 40% OFF across the store · Free shipping on orders over $99</div>
<nav>
<div className="w">
<div className="logo" style={{cursor:"pointer"}} onClick={()=>go("home")}>NEXORA</div>
<div className="links">{PAGES.map(p=>(<a key={p[0]} className={r===p[0]?"on":""} onClick={()=>go(p[0])}>{p[1]}</a>))}</div>
<input className="search" placeholder="Search for products…" value={q} onChange={e=>{setQ(e.target.value);if(r!=="shop")go("shop")}}/>
<span className="ic" style={{cursor:"pointer"}} onClick={()=>go("cart")}>🛒{count>0&&(<span className="cnt">{count}</span>)}</span>
</div>
</nav>{r==="home"&&(<Home go={go} add={add}/>)}{r==="shop"&&(<Shop key={cat} go={go} add={add} q={q} cat0={cat}/>)}{r==="product"&&(<Product key={sel} id={sel} go={go} add={add}/>)}{r==="cart"&&(<Cart cart={cart} setCart={setCart} go={go} toast={toast}/>)}{r==="deals"&&(<Deals go={go} add={add}/>)}{r==="about"&&(<About toast={toast} go={go}/>)}<Footer go={go}/>
<Drawer cart={cart} open={dr} close={()=>setDr(false)} go={go}/>
<button className="btt" onClick={()=>scrollTo({top:0,behavior:"smooth"})}>↑</button>{t&&(<div className="toast">{t}</div>)}</div>)}
