<p align="center">
  <img src="screenshots/banner.svg" alt="Big Bash Cricket 3D — BBL|16 & WBBL|12 2026-27 Edition" width="100%" />
</p>

<p align="center">
  <a href="https://nityant-singhal.github.io/bash-blitz-3d/"><img src="https://img.shields.io/badge/▶_Play_Live-FFE033?style=for-the-badge&logoColor=0B1018" alt="Play Live" /></a>
  <img src="https://img.shields.io/badge/16_Full_Playing_XIs-0B193B?style=for-the-badge" alt="16 Full Playing XIs" />
  <img src="https://img.shields.io/badge/7_Formats_•_5_Difficulties-0B193B?style=for-the-badge" alt="7 Formats and 5 Difficulties" />
  <img src="https://img.shields.io/badge/LHB_/_RHB_•_Spin_•_Swing-0B193B?style=for-the-badge" alt="LHB RHB Spin Swing" />
</p>

<p align="center">
  Realistic <strong>2026–27 BBL|16 (Men's) &amp; WBBL|12 (Women's)</strong> 3D cricket built with <strong>Three.js</strong> — olive-emerald mowed turf, weathered dusty clay pitch, articulated players with ridged pads &amp; contact shadows, <strong>176 real players across 16 complete Playing XIs</strong>, clearly mirrored <strong>LHB vs RHB</strong> stances, opener/next-batter/next-bowler selectors, physical running between wickets, separated <strong>Spin &amp; Swing</strong> controls with a continuous <strong>GOOD → PERFECT ★</strong> release meter, <strong>unlimited Lofts</strong>, <strong>7 formats</strong>, and <strong>5 opponent difficulty levels</strong>.
</p>

---

## Gallery

<p align="center">
  <img src="screenshots/bb-home.png" alt="Big Bash Cricket 3D — BBL|16 & WBBL|12 Home Screen" width="96%" />
  <br/><sub><strong>Home Screen</strong> · Men's <strong>BBL|16</strong> &amp; Women's <strong>WBBL|12</strong> league switch, 60s Six Derby &amp; 2026–27 Playing XIs</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/bb-batting.png" alt="BBL|16 Realistic Broadcast Batting — LHB Stance" width="100%" />
      <br/><sub><strong>Realistic Broadcast Batting (LHB)</strong> · Articulated batters, standing umpire, clay pitch, Field Radar &amp; golden Loft orb</sub>
    </td>
    <td width="50%" align="center">
      <img src="screenshots/bb-bowling.png" alt="WBBL|12 Separated Bowling Controls & Continuous Meter" width="100%" />
      <br/><sub><strong>Separated Spin &amp; Swing + GOOD Meter</strong> · Delivery type, direction, 0–100% amount &amp; continuous accuracy bar</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/bb-xi.png" alt="Match Playing XI Lineup & Opener Selection" width="100%" />
      <br/><sub><strong>Full Playing XIs &amp; Roles</strong> · Pick your 2 openers, opening bowler, next batter after wickets &amp; bowler each over</sub>
    </td>
    <td width="50%" align="center">
      <img src="screenshots/bb-setup.png" alt="Match Setup — 7 Formats & 5 Difficulty Levels" width="100%" />
      <br/><sub><strong>7 Formats &amp; 5 Difficulties</strong> · 2 Ov to Test Match · Very Easy, Easy, Medium, Hard &amp; Legend</sub>
    </td>
  </tr>
</table>

---

## Key Features

- **Realistic Broadcast 3D Stadium** — Procedural mowed olive-emerald turf with bump mapping, feathered dusty clay pitch with bowler footmarks & cracks, articulated players with sculpted knee-roll pads, steel helmet grilles, soft ground contact shadows, muted stadium bowl, floodlight halos, and a telephoto behind-umpire camera.
- **16 Complete Playing XIs (176 Real 2026–27 Players)** — All 8 Men's **BBL|16** and 8 Women's **WBBL|12** teams with **11 unique players each**, role badges (`C`, `WK`, `OPN`, `BAT`, `AR`, `PACE`, `SPIN`), `LHB`/`RHB` tags, jersey back names & numbers, and side-by-side **Playing XI** lineup before every match.
- **Full Captaincy Flow** — Choose your **2 Openers** or **Opening Bowler** on the Playing XI screen, pick your **Next Batter** whenever a wicket falls, and select your **Next Bowler** after every over *(no consecutive overs allowed)*.
- **Unmistakably Mirrored LHB / RHB & Physical Running** — Right-handers face screen-left off-side; left-handers mirror cleanly facing screen-right off-side with matching crease arc & `[LHB]`/`[RHB]` scorebar badges. **One `RUN` tap = one physical sprint** between creases (spam disabled while running, with live fielder throws & **Run Out** risk).
- **Separated Spin & Swing Controls + Continuous `GOOD` Meter** — Independently pick **1 · Delivery Type**, **2 · Direction** (`IN/STR/OUT` or `OFF/ARM/LEG`), and **3 · Amount** (`0%–100%` buttons + slider), synced live to the 5-wedge Fan Wheel and pitch curve preview. Continuous release meter scales smoothly through **`POOR/EASY → AVERAGE → GOOD → PERFECT ★`** *(plus razor absolute peak tick!)* and **`NO BALL`**.
- **7 Match Formats & 5 Opponent Difficulty Levels** — `2 Overs`, `5 Overs`, `10 Overs`, `100 Balls`, `20 Overs`, `50 Overs` *(day sky)*, and **`Test Match`** *(red ball, white kits, 4 innings & `DECLARE`)* across **`Very Easy`, `Easy`, `Medium`, `Hard` & `Legend`**.

---

## Controls

| Action | Desktop | Touch / Screen |
| :--- | :--- | :--- |
| **Slide Batter Left / Right** | Mouse Move or `A / D` (`← / →`) | `◄ / ►` crease arrows |
| **Unlimited Loft (Six)** | `W`, `Right-Click`, `K`, or `LOFT LOCK` | Golden **`LOFT`** orb |
| **Drive / Block / Physical Run** | `Space` / `Left-Click` · `S` · `F` | **`DRIVE`** · **`BLOCK`** · **`RUN`** |
| **Shot Styles (Batting)** | `1–5` | Style chips |
| **Bowling Controls** | `1–4` (type), `Q / E` (dir), `C` (side), `Space` (meter/release) | Separate Type, Dir, `0–100%` & **`BOWL`** |
| **Power Surge / DRS / XI / Mute / Pause** | `P` / `R` / — / `M` / `Esc` | HUD buttons |

---

## Run Locally

```bash
npx serve .
# or
python -m http.server 8000
```

<p align="center"><sub>Built by <strong>Nityant Singhal</strong> — © 2026 All Rights Reserved. Non-sponsored original fan build featuring authentic franchise colors &amp; 2026–27 Playing XIs.</sub></p>
