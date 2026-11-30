import { useState, useEffect } from 'react';

export default function Cnt({ to, suf }) { const [v, setV] = useState(0); useEffect(() => { let s = 0; const i = setInterval(() => { s += Math.ceil(to / 40); if (s >= to) { s = to; clearInterval(i) } setV(s) }, 30); return () => clearInterval(i) }, []); return v + suf }
