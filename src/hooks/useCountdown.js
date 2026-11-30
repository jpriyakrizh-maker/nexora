import {useState,useEffect} from 'react';

export default function useCD(){const [s,setS]=useState(2*86400+14*3600+36*60+45);useEffect(()=>{const t=setInterval(()=>setS(x=>x>0?x-1:0),1000);return()=>clearInterval(t)},[]);
return[["Days",Math.floor(s/86400)],["Hours",Math.floor(s%86400/3600)],["Mins",Math.floor(s%3600/60)],["Secs",s%60]]}
