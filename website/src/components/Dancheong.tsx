import type { ReactElement } from 'react';

/**
 * 단청 4색을 기하 무늬로 다시 짠 장식(Geometric Remix).
 * 정사각형 칸마다 원·반원·사분원·마름모를 한 가지씩 둡니다. 순수 장식이라 화면 읽기 프로그램에는 숨깁니다.
 */
const C = { red: '#c8372d', teal: '#1f6f78', gold: '#e2a93b', navy: '#2c4f8c', paper: '#EADFC6', ink: '#16202e' };

type Shape = 'circle' | 'half-t' | 'half-b' | 'q-tl' | 'q-br' | 'q-tr' | 'q-bl' | 'diamond' | 'ring' | 'square';
const GRID: Array<[Shape, string, string]> = [
  ['q-br', C.gold, C.ink], ['circle', C.teal, C.ink], ['half-b', C.red, C.ink], ['square', C.navy, C.ink],
  ['ring', C.paper, C.navy], ['q-tl', C.red, C.ink], ['diamond', C.gold, C.teal], ['q-bl', C.teal, C.ink],
  ['half-t', C.navy, C.ink], ['square', C.gold, C.red], ['q-tr', C.paper, C.ink], ['circle', C.red, C.navy],
  ['q-tr', C.teal, C.ink], ['ring', C.gold, C.ink], ['half-t', C.paper, C.teal], ['q-br', C.navy, C.ink],
];

function Tile({ shape, fg, bg, x, y, s }: { shape: Shape; fg: string; bg: string; x: number; y: number; s: number }) {
  const h = s / 2;
  const shapes: Record<Shape, ReactElement> = {
    circle: <circle cx={x + h} cy={y + h} r={h * 0.78} fill={fg} />,
    ring: <circle cx={x + h} cy={y + h} r={h * 0.6} fill="none" stroke={fg} strokeWidth={s * 0.14} />,
    'half-t': <path d={`M${x} ${y + h} A${h} ${h} 0 0 1 ${x + s} ${y + h} Z`} fill={fg} />,
    'half-b': <path d={`M${x} ${y + h} A${h} ${h} 0 0 0 ${x + s} ${y + h} Z`} fill={fg} />,
    'q-tl': <path d={`M${x} ${y} L${x + s} ${y} A${s} ${s} 0 0 1 ${x} ${y + s} Z`} fill={fg} />,
    'q-br': <path d={`M${x + s} ${y + s} L${x} ${y + s} A${s} ${s} 0 0 1 ${x + s} ${y} Z`} fill={fg} />,
    'q-tr': <path d={`M${x + s} ${y} L${x + s} ${y + s} A${s} ${s} 0 0 1 ${x} ${y} Z`} fill={fg} />,
    'q-bl': <path d={`M${x} ${y + s} L${x} ${y} A${s} ${s} 0 0 1 ${x + s} ${y + s} Z`} fill={fg} />,
    diamond: <path d={`M${x + h} ${y + s * 0.1} L${x + s * 0.9} ${y + h} L${x + h} ${y + s * 0.9} L${x + s * 0.1} ${y + h} Z`} fill={fg} />,
    square: <rect x={x + s * 0.22} y={y + s * 0.22} width={s * 0.56} height={s * 0.56} fill={fg} />,
  };
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={bg} />
      {shapes[shape]}
    </g>
  );
}

export function DancheongGrid({ className }: { className?: string }) {
  const s = 100;
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      {GRID.map(([shape, fg, bg], i) => (
        <Tile key={i} shape={shape} fg={fg} bg={bg} x={(i % 4) * s} y={Math.floor(i / 4) * s} s={s} />
      ))}
    </svg>
  );
}

/** 단청 띠: 앱 위·아래 띠와 같은 네 색. */
export function DancheongBand({ className }: { className?: string }) {
  return (
    <div className={`dc-band ${className ?? ''}`} aria-hidden="true">
      <i style={{ background: C.red }} /><i style={{ background: C.teal }} /><i style={{ background: C.gold }} /><i style={{ background: C.navy }} />
    </div>
  );
}

/** 작은 기하 아이콘(특징 카드용). */
export function GeoIcon({ index }: { index: number }) {
  const sets: Array<[Shape, string, string]> = [['q-br', C.teal, '#0f1824'], ['half-t', C.gold, '#0f1824'], ['circle', C.red, '#0f1824']];
  const [shape, fg, bg] = sets[index % sets.length];
  return (
    <svg className="geo-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <Tile shape={shape} fg={fg} bg={bg} x={0} y={0} s={48} />
    </svg>
  );
}
