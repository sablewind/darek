/** The land-registry sheet behind the headline: a jittered grid of plots with their numbers. */
const corner = (x: number, y: number) => [x * 120 + ((x * 37 + y * 17) % 34) - 17, y * 105 + ((x * 23 + y * 41) % 30) - 15];

const CELLS = Array.from({ length: 8 * 12 }, (_, i) => {
  const x = i % 12;
  const y = Math.floor(i / 12);
  return {
    points: [corner(x, y), corner(x + 1, y), corner(x + 1, y + 1), corner(x, y + 1)].map((p) => p.join(",")).join(" "),
    label: (x * 5 + y * 3) % 4 === 0 ? { x: x * 120 + 46, y: y * 105 + 58, no: 100 + x * 13 + y * 7 } : null,
  };
});

export function Parcels() {
  return (
    <svg className="parcel" viewBox="0 0 1440 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {CELLS.map((cell) => (
        <g key={cell.points}>
          <polygon points={cell.points} fill="none" stroke="#24494E" strokeWidth="1.2" />
          {cell.label && (
            <text x={cell.label.x} y={cell.label.y} fill="#3A686D" fontSize="13">
              {cell.label.no}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
