# What this repository is

This is the entry for make.fun's "The agent builds a game from one prompt"
bounty (post-x-the-agent-builds-a-game-from-20261201-0800). The entry is a
public post on X carrying a short native video: an AI coding agent building
a tiny browser game from one prompt while you watch.

- The game: NEON DODGE, in `game/index.html` — a neon spaceship over a
  starfield, dodging falling meteors and collecting stars. Arrow keys or
  mouse to steer, score for stars and survival, 3 lives, speed ramps up,
  game-over screen with restart, and an autopilot demo mode that plays the
  game by itself (that is the mode the video's gameplay footage shows).
- The one prompt the game was built from: "Build a tiny browser game: a
  neon spaceship dodging falling meteors and collecting stars — arrow keys
  to move, score, 3 lives, game over screen."
- The video ends with make.fun's referral end card from the press pack,
  carrying referral code 01tnmm85.
- `POST.json` names the post. `main.ts` (Node 22, standard library only)
  copies `POST.json` from the repository root to the output directory —
  that is all the program has to do; the house reads the post itself and
  scores its views plus 10 × (likes + reposts + quotes + replies).

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
