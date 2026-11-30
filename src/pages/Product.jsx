import {useState} from 'react';
import {P,money} from '../data/products';
import Card from '../components/Card';
import Sec from '../components/Sec';
import Reviews from '../components/Reviews';
import Tabs from '../components/Tabs';
import ProductImg from '../components/ProductImg';

export default function Product({id,go,add}){const p=P[id];const [n,setN]=useState(1);const [cl,setCl]=useState(0);
return (<div className="w">
<div className="pd">
<div className="thumb zm" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--zx",(e.clientX-r.left)/r.width*100+"%");e.currentTarget.style.setProperty("--zy",(e.clientY-r.top)/r.height*100+"%")}}>
<span style={{filter:`hue-rotate(${cl*50}deg)`}}>
<ProductImg p={p}/>
</span>
</div>
<div>
<span className="tag">{p.cat}</span>
<h1>{p.name}</h1>
<div className="meta">
<span className="st">★★★★★</span> {p.rate} · {p.rev} reviews</div>
<div className="pr">{money(p.price)} {p.old>0&&(<s style={{fontSize:16,color:"var(--mu)"}}>{money(p.old)}</s>)}</div>
<Tabs/>
<div className="sw">{["#4fd9b0","#222","#c9c9c9"].map((c,i)=>(<i key={c} className={cl===i?"on":""} style={{background:c}} onClick={()=>setCl(i)}/>))}</div>
<span className="q">
<button onClick={()=>setN(Math.max(1,n-1))}>−</button>{n}<button onClick={()=>setN(n+1)}>+</button>
</span>
<button className="btn" onClick={()=>add(id,n)}>Add to Cart</button>
</div>
</div>
<Sec t="Customer Reviews">
<Reviews/>
</Sec>
<Sec t="Related Products">
<div className="grid s">{P.filter(x=>x.cat===p.cat&&x.id!==id).slice(0,4).map(x=>(<Card key={x.id} p={x} go={go} add={add}/>))}</div>
</Sec>
</div>)}
