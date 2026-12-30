<p align="center">
  <img src="screenshots/banner.svg" alt="Bash Blitz 3D — Night Broadcast Cricket" width="100%" />
</p>

<p align="center">
  <a href="https://nityant-singhal.github.io/bash-blitz-3d/"><img src="https://img.shields.io/badge/▶_Play_Live-FF5E14?style=for-the-badge&logoColor=white" alt="Play Live" /></a>
  <img src="https://img.shields.io/badge/8_Franchises-0B193B?style=for-the-badge" alt="8 Franchises" />
  <img src="https://img.shields.io/badge/5_Shot_Styles-0B193B?style=for-the-badge" alt="5 Shot Styles" />
  <img src="https://img.shields.io/badge/Swing_•_Seam_•_DRS-0B193B?style=for-the-badge" alt="Swing Seam DRS" />
  <img src="https://img.shields.io/badge/Zero_Build_•_Three.js-0B193B?style=for-the-badge" alt="Zero Build Three.js" />
</p>

<p align="center">
  A fast, authentic <strong>3D night-stadium T20 cricket game</strong> built with <strong>Three.js</strong>, procedural Canvas jerseys, a live stadium jumbotron, animated umpire signals, comfortable on-screen <strong>Loft</strong> &amp; <strong>Swing</strong> controls, Hawk-Eye DRS, and Web Audio synthesis — zero external image or audio assets.
</p>

---

## Gallery

<p align="center">
  <img src="screenshots/bb-home.png" alt="Bash Blitz 3D Night Stadium Home Screen" width="96%" />
  <br/><sub><strong>Night Stadium Home</strong> · Orbit camera over floodlit turf, live jumbotron &amp; match launcher</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/bb-batting.png" alt="Bash Blitz 3D Batting with Loft Button, Shot Styles & 3D Arc Preview" width="100%" />
      <br/><sub><strong>Batting Console</strong> · Dedicated Loft / Drive / Block buttons, Loft Lock, 5 shot styles &amp; live 3D arc preview</sub>
    </td>
    <td width="50%" align="center">
      <img src="screenshots/bb-bowling.png" alt="Bash Blitz 3D Bowling with Curved Swing Preview & Pitch Ring" width="100%" />
      <br/><sub><strong>Bowling Swing &amp; Seam</strong> · Interactive Inswing/Outswing slider, Over/Round wicket toggle &amp; curved 3D path</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="screenshots/bb-teams.png" alt="Bash Blitz 3D Franchises, Procedural Jerseys & Squads" width="82%" />
      <br/><sub><strong>Franchises &amp; Squads</strong> · 8 original teams, custom procedural jerseys &amp; player profiles</sub>
    </td>
  </tr>
</table>

---

## Key Features

- **Comfortable On-Screen Batting Console (Desktop + Mobile)** — Dedicated **`LOFT (6)`**, **`DRIVE (4)`**, **`BLOCK`**, **`LOFT LOCK`** toggle, crease steppers (`◄` / `►`), and **5 Shot Styles** (*Classic, Cover, Pull, Sweep, Helicopter*) with live **3D trajectory arc preview**!
- **Interactive Bowling Swing & Seam** — Live **`INSWING / OUTSWING` slider**, quick `IN` / `OUT` buttons, **`OVER / ROUND` the wicket** angle switch, 8 delivery variations (4 Fast + 4 Spin), and a **3D curved ball path preview** on the pitch.
- **Authentic Night-Stadium Atmosphere** — Twilight starfield sky dome, 4 floodlight towers, live **CanvasTexture Jumbotron scoreboard**, animated **LED boundary rope**, non-striker batter, running stride animations, and a **standing Umpire** signaling 6, 4, OUT, Wide & No-Ball!
- **Lag-Proof Simulation-Clock Timing** — Timing error stays locked to the actual 3D ball position even across pauses or frame drops, with natural directional shifts (*early → leg-side, late → off-side*).
- **Full T20 Drama & Formats** — *1-Over Super Over*, *2-Over T20 Blitz*, *5-Over Mini-Bash*, and *60s Six Derby*, plus **Power Surge**, **Free Hit**, **3D Hawk-Eye DRS**, Wagon Wheel & Pitch Map!
- **8 Franchises & 6 Unlockable Bats** — Procedural 256×256 jersey patterns, 3-player squads with bios & stat bars, and glowing bat trails saved in `localStorage`.

---

## Controls

| Action | Desktop | Touch / Console |
| :--- | :--- | :--- |
| **Aim / Shift Crease** | Move Mouse or `A / D` (`← / →`) | Left aim pad or `◄ / ►` |
| **Loft Shot (Six)** | `Right-Click`, `W`, `K` *(or enable `LOFT LOCK`)* | **`LOFT`** button |
| **Ground Drive (Four)** | `Left-Click` or `Space` | **`DRIVE`** button |
| **Block** | `S` / `↓` / `L` | **`BLOCK`** button |
| **Shot Style (Batting)** | `1–5` or `Q / E` | Style chips |
| **Bowling Swing / Wicket Side** | `Q / E` (Swing), `C` (Over/Round), `1–4` (Variation) | Swing slider & toggles |
| **Power Surge / DRS / Mute / Pause** | `P` / `R` / `M` / `Esc` | HUD buttons |

---

## Run Locally

Because Bash Blitz 3D uses ES Modules (`<script type="module">`), serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server 8000
```

---

<p align="center">
  <a href="https://github.com/Nityant-Singhal"><img src="https://img.shields.io/badge/GitHub-Nityant--Singhal-0F172A?style=flat-square&logo=github" alt="GitHub" /></a>
  <a href="https://www.instagram.com/nityant.singhal/?hl=en"><img src="https://img.shields.io/badge/Instagram-@nityant.singhal-0F172A?style=flat-square&logo=instagram&logoColor=F472B6" alt="Instagram" /></a>
</p>
<p align="center"><sub>Built by <strong>Nityant Singhal</strong> — © 2026 All Rights Reserved.</sub></p>
