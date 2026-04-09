import { useState } from 'react';

function Square({ value, onSquareClick, isWinningSquare }) {
  const toneClass =
    value === 'X'
      ? 'text-cyan-200'
      : value === 'O'
      ? 'text-orange-200'
      : 'text-white/40';

  return (
    <button
      className={[
        'group aspect-square w-full rounded-2xl border text-4xl font-black transition duration-200 md:text-5xl',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900',
        isWinningSquare
          ? 'border-cyan-200/80 bg-cyan-300/20 shadow-[0_0_30px_rgba(34,211,238,0.35)]'
          : 'border-white/20 bg-white/5 hover:scale-[1.02] hover:bg-white/10',
        toneClass,
      ].join(' ')}
      onClick={onSquareClick}
    >
      <span className="inline-block transition duration-200 group-hover:scale-110">{value ?? '·'}</span>
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && squares.every(Boolean);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if (isDraw) {
    status = 'It is a draw.';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <div className="space-y-4">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/95 backdrop-blur-md md:text-base">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]" />
        {status}
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/15 bg-slate-950/40 p-3 backdrop-blur-md md:gap-4 md:p-4">
        <Square
          value={squares[0]}
          isWinningSquare={winningLine.includes(0)}
          onSquareClick={() => handleClick(0)}
        />
        <Square
          value={squares[1]}
          isWinningSquare={winningLine.includes(1)}
          onSquareClick={() => handleClick(1)}
        />
        <Square
          value={squares[2]}
          isWinningSquare={winningLine.includes(2)}
          onSquareClick={() => handleClick(2)}
        />
        <Square
          value={squares[3]}
          isWinningSquare={winningLine.includes(3)}
          onSquareClick={() => handleClick(3)}
        />
        <Square
          value={squares[4]}
          isWinningSquare={winningLine.includes(4)}
          onSquareClick={() => handleClick(4)}
        />
        <Square
          value={squares[5]}
          isWinningSquare={winningLine.includes(5)}
          onSquareClick={() => handleClick(5)}
        />
        <Square
          value={squares[6]}
          isWinningSquare={winningLine.includes(6)}
          onSquareClick={() => handleClick(6)}
        />
        <Square
          value={squares[7]}
          isWinningSquare={winningLine.includes(7)}
          onSquareClick={() => handleClick(7)}
        />
        <Square
          value={squares[8]}
          isWinningSquare={winningLine.includes(8)}
          onSquareClick={() => handleClick(8)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-white/70 md:text-sm">
        <div className="rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-3 py-2 text-center">X starts first</div>
        <div className="rounded-xl border border-orange-300/30 bg-orange-300/10 px-3 py-2 text-center">
          O counters second
        </div>
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Move #' + move;
    } else {
      description = 'Game start';
    }

    const isActiveMove = move === currentMove;
    return (
      <li key={move}>
        <button
          className={[
            'w-full rounded-xl border px-3 py-2 text-left text-sm font-semibold transition',
            isActiveMove
              ? 'border-fuchsia-200/70 bg-fuchsia-200/20 text-fuchsia-50'
              : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10',
          ].join(' ')}
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-8 text-white md:px-8 md:py-12">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl animate-[float_10s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-400/20 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

      <section className="relative mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/15 bg-slate-900/55 p-5 shadow-2xl shadow-slate-950/50 backdrop-blur-xl md:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">Arcade Classic</p>
              <h1 className="title-font text-4xl leading-tight text-white md:text-5xl">Tic-Tac-Glow</h1>
              <p className="mt-2 max-w-md text-sm text-white/70 md:text-base">
                A polished duel board with neon accents, playful motion, and an instant move timeline.
              </p>
            </div>
            <button
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              onClick={resetGame}
            >
              New Match
            </button>
          </div>

          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </div>

        <aside className="rounded-[2rem] border border-white/15 bg-slate-900/45 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl md:p-8">
          <h2 className="title-font text-2xl text-white md:text-3xl">Timeline</h2>
          <p className="mt-1 text-sm text-white/70">Jump between turns and branch the game from any move.</p>

          <ol className="mt-5 grid max-h-[26rem] gap-2 overflow-auto pr-1">{moves}</ol>
        </aside>
      </section>
    </main>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}
