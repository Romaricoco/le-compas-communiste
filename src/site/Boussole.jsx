// Boussole animée en SVG simple (aucun WebGL) : l'aiguille oscille puis se cale.
export default function Boussole() {
  const graduations = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg className="boussole" viewBox="-110 -110 220 220" role="img" aria-label="Boussole à aiguille rouge">
      <circle r="100" className="b-cercle" />
      <circle r="84" className="b-cercle fin" />
      {graduations.map((i) => (
        <line key={i} x1="0" y1={i % 5 === 0 ? -100 : -96} x2="0" y2="-90" transform={`rotate(${i * 6})`} className="b-grad" />
      ))}
      <text x="0" y="-64" className="b-lettre">COMMUN</text>
      <text x="0" y="74" className="b-lettre bas">CAPITAL</text>
      <g className="aiguille">
        <polygon points="0,-78 7,0 -7,0" className="a-rouge" />
        <polygon points="0,78 7,0 -7,0" className="a-creme" />
        <circle r="6" className="a-pivot" />
      </g>
    </svg>
  );
}
