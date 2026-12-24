import { useEffect, useRef } from 'react';

// Un fil rouge qui se tisse le long de la page à mesure qu'on descend.
export default function FilRouge() {
  const ref = useRef(null);
  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const L = p.getTotalLength();
    p.style.strokeDasharray = L;
    const maj = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? window.scrollY / max : 0;
      p.style.strokeDashoffset = L * (1 - Math.min(1, 0.04 + t));
    };
    maj();
    window.addEventListener('scroll', maj, { passive: true });
    window.addEventListener('resize', maj);
    return () => { window.removeEventListener('scroll', maj); window.removeEventListener('resize', maj); };
  }, []);
  return (
    <svg className="fil" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
      <path ref={ref} d="M50 0 C 20 120, 80 220, 50 330 S 20 560, 55 680 S 80 900, 50 1000" fill="none" stroke="#c0281c" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
