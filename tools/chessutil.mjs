// Shared chess plumbing for the engine-driven tools (audit/gaps/traps/mine), so one copy of the
// castling normalisation cannot drift away from the others: chessops stores castling as
// king-takes-rook (e1h1, e1a1), while Stockfish and our own UCI keys want the real landing square.
import { makeFen } from 'chessops/fen';
import { parsePgn, startingPosition } from 'chessops/pgn';
import { parseSan, makeSan } from 'chessops/san';
import { makeUci } from 'chessops/util';

/** Normalise a chessops move to the UCI Stockfish would print (king lands on g1/c1, not the rook). */
export const std = (pos, m) => {
  const pc = pos.board.get(m.from);
  let to = m.to;
  if (pc?.role === 'king' && pos.board.get(m.to)?.color === pc.color) to = m.to > m.from ? m.from + 2 : m.from - 2;
  return makeUci({ from: m.from, to, promotion: m.promotion });
};

/** A position key that ignores clocks: placement, side to move, castling, en passant. */
export const key4 = p => makeFen(p.toSetup()).split(' ').slice(0, 4).join(' ');

/** Every position a PGN pack reaches, keyed by key4, with the replies the pack already has.
 *  gaps and traps both want exactly this map, and used to carry their own copy of the walk. */
export const packNodes = text => {
  const nodes = new Map(); // key -> { fen, path:[san], turn, moves:Set(uci) }
  const walk = (n, p, path) => {
    for (const c of n.children) {
      const m = parseSan(p, c.data.san);
      if (!m) continue;
      const k = key4(p);
      if (!nodes.has(k)) nodes.set(k, { fen: makeFen(p.toSetup()), path: [...path], turn: p.turn, moves: new Set() });
      nodes.get(k).moves.add(std(p, m));
      const q = p.clone(); q.play(m);
      walk(c, q, [...path, makeSan(p, m)]);
    }
  };
  for (const g of parsePgn(text)) {
    const root = startingPosition(g.headers);
    if (root.isErr) continue;
    walk(g.moves, root.unwrap(), []);
  }
  return nodes;
};
