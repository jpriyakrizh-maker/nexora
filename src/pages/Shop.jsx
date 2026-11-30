import {useState} from 'react';
import {P,CATS} from '../data/products';
import Card from '../components/Card';
import Sec from '../components/Sec';
import Promo from '../components/Promo';
import GlassBanner from '../components/GlassBanner';

export default function Shop({go,add,q,cat0}){const [cat,setCat]=useState(cat0||"All");const [so,setSo]=useState("pop");
let L=P.filter(p=>(cat==="All"||p.cat===cat)&&p.name.toLowerCase().includes(q.toLowerCase()));
L=[...L].sort((a,b)=>so==="lo"?a.price-b.price:so==="hi"?b.price-a.price:b.rev-a.rev);
return (<div className="w">
<Promo go={go}/>
<GlassBanner go={go}/>
<div className="sh">
<h2>Shop All ({L.length})</h2>
<select value={so} onChange={e=>setSo(e.target.value)}>
<option value="pop">Most popular</option>
<option value="lo">Price: low to high</option>
<option value="hi">Price: high to low</option>
</select>
</div>
<div className="chips">{["All",...CATS.map(c=>c[0])].map(c=>(<span key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(c)}>{c}</span>))}</div>
<div className="grid s">{L.map(p=>(<Card key={p.id} p={p} go={go} add={add}/>))}</div>{cat==="All"&&!q&&(<div>
<Sec t="Trending Now">
<div className="grid">{P.slice(12,18).map(p=>(<Card key={p.id} p={p} go={go} add={add}/>))}</div>
</Sec>
<Sec t="Top Rated">
<div className="grid">{[...P].sort((a,b)=>b.rate-a.rate).slice(0,6).map(p=>(<Card key={p.id} p={p} go={go} add={add}/>))}</div>
</Sec>
</div>)}</div>)}
