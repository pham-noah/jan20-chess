// Guards the one copy of the castling normalisation the engine tools share: a king that took its own
// rook has to come out as the g/c-file landing Stockfish prints, and every other move passes through.
import { Chess } from 'chessops/chess';
import { parseFen } from 'chessops/fen';
import { std, key4 } from './chessutil.mjs';

let fail = 0;
const t = (name, ok, detail = '') => { console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : detail); if (!ok) fail++; };

const start = Chess.fromSetup(parseFen('r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1').unwrap()).unwrap();
t('std: the king lands on g1', std(start, { from: 0x04, to: 0x07 }) === 'e1g1', std(start, { from: 0x04, to: 0x07 }));
t('std: the king lands on c1', std(start, { from: 0x04, to: 0x00 }) === 'e1c1', std(start, { from: 0x04, to: 0x00 }));
const black = Chess.fromSetup(parseFen('r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R b KQkq - 0 1').unwrap()).unwrap();
t('std: black lands on g8', std(black, { from: 0x3c, to: 0x3f }) === 'e8g8', std(black, { from: 0x3c, to: 0x3f }));
t('std: black lands on c8', std(black, { from: 0x3c, to: 0x38 }) === 'e8c8', std(black, { from: 0x3c, to: 0x38 }));
t('std: an ordinary move is untouched', std(start, { from: 0x0c, to: 0x1c }) === 'e2e4', std(start, { from: 0x0c, to: 0x1c }));
t('std: a promotion keeps its piece', std(start, { from: 0x0c, to: 0x1c, promotion: 'queen' }) === 'e2e4q',
  std(start, { from: 0x0c, to: 0x1c, promotion: 'queen' }));

t('key4: drops the clocks', key4(start) === 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq -', key4(start));

console.log(fail ? `${fail} FAILED` : 'all tool helpers ok');
process.exit(fail ? 1 : 0);
