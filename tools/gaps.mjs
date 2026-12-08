// Finds plausible opponent replies that a pack does not answer. Usage: node tools/gaps.mjs pack.pgn white|black out.json
import { createRequire } from 'module';
import fs from 'fs';
import { Chess } from 'chessops/chess';
import { makeSan } from 'chessops/san';
import { parseUci } from 'chessops/util';
import { packNodes } from './chessutil.mjs';
const require = createRequire(import.meta.url);
const { createSF, score } = require('./sf.cjs');
const [file, side, out] = process.argv.slice(2);
const nodes = packNodes(fs.readFileSync(file, 'utf8')); // key -> { fen, path:[san], turn, moves:Set(uci) }
const sf = createSF(); await sf.init();
const gaps = [];
for (const [k, n] of nodes) {
  if (n.turn === side) continue;                       // only positions where the opponent moves
  if (n.path.length > 22) continue;
  const pos = Chess.fromSetup((await import('chessops/fen')).parseFen(n.fen).unwrap()).unwrap();
  const have = new Set(n.moves);                        // packNodes already normalised castling
  const r = await sf.search(n.fen, { depth: 13, multipv: 4 });
  const top = score(r.pvs[0]);
  for (const pv of r.pvs) {
    if (top - score(pv) > 70) continue;
    const u = pv.pv[0]; if (have.has(u)) continue;
    const m = parseUci(u); const pc = pos.board.get(m.from); if (pc?.role === 'king' && Math.abs((m.from & 7) - (m.to & 7)) === 2) m.to = m.to > m.from ? (m.from & 56) | 7 : m.from & 56;
    gaps.push({ ply: n.path.length, path: n.path, san: makeSan(pos, m), uci: u, eval: score(pv), best: top });
  }
}
gaps.sort((a, b) => a.ply - b.ply || b.eval - a.eval);
fs.writeFileSync(out, JSON.stringify(gaps));
console.log(file, 'opponent positions', [...nodes.values()].filter(n => n.turn !== side).length, 'gaps', gaps.length);
gaps.slice(0, 12).forEach(g => console.log(String(g.ply).padStart(3), g.path.join(' '), '>>', g.san, `(${g.eval})`));
sf.quit();
