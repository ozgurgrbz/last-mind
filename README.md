# Last Mind

*Capture the machine's Core before it takes your Brain.*

A chess-based game about keeping your own mind. White is always humanity; Black is always the AI.

**[Play Last Mind](https://ozgurgrbz.github.io/last-mind/)**

| Moves like | Human | AI |
|---|---|---|
| King | Brain | Core |
| Queen | Heart | Reactor |
| Rook | Arm | Claw |
| Bishop | Eye | Camera |
| Knight | Leg | Drone |
| Pawn | Cell | Bot |

## Rules
- Pieces move as in chess. Win by capturing the Brain or Core; there is no check.
- No castling or en passant.
- A Cell or Bot reaching the far side becomes a Heart/Reactor, Arm/Claw, Eye/Camera or Leg/Drone.
- Draws: threefold repetition, 50 moves each without progress, or no legal move.

## Features
Computer opponent with three levels, two-player mode, undo, move history, a result screen, evolution choice, its own piece icons, light and dark themes.
No accounts, server or external libraries.

## Tests
Run `node tests.js`.

## Status
Early prototype. In 50 computer-vs-computer games: AI won 20, humans 17, 13 draws; median length 76 moves.

## Next
Playtesting, an installable app version, online play.
