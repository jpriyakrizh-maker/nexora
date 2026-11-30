import { useState } from 'react';
export default function ProductImg({ p }) {
  const [bad, setBad] = useState(false);
  return p.img && !bad ? (<img src={p.img} alt={p.name} loading="lazy" onError={() => setBad(true)} />) : p.ic;
}
