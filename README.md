# BLOOM.exe — A Flower Created Entirely Through Code

> **"Who needs flowers? If u can code them!"**

`BLOOM.exe` is a real-time generative botanical installation built with **Three.js**, **WebGL2**, and **custom GLSL shaders**. Every petal, vein, crimson speckle, silky marginal fibre, golden anther, leaf, unopened bud, and floating pollen particle is synthesized mathematically on the GPU — with **zero images, zero external CDNs, and zero runtime network requests**.

Designed as a cinematic **50/50 split-screen** showcase ready to record on a laptop for an Instagram coding reel:

- **Left Half — Live Code Editor & Terminal:** Displays the actual running source modules (`scene.js`, `leaves.js`, `petals.js`, `petal.frag`, `flower.js`) with syntax highlighting, line numbers, active-line tracking synchronized to each blooming phase, `RENDERING` → `LIVE` status badge, and an integrated execution terminal.
- **Right Half — Procedural Pink Stargazer Lily:** A 3D six-petal velvet lily blooming smoothly from a growing stem over ~8.8 seconds and swaying continuously in a gentle breeze against pure black.

---

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18+

### Install & Launch

```bash
npm install
npm run dev
```

*(On Windows PowerShell with restricted script execution policy, run `npm.cmd install` and `npm.cmd run dev`.)*

Then open the local URL printed by Vite (default: `http://127.0.0.1:5173/`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Controls & Shortcuts

Unobtrusive controls sit in the top-right corner of the visualization pane (hover to brighten):

| Control | Shortcut | Action |
| --- | --- | --- |
| **REPLAY BLOOM** | `R` | Restarts the 4-phase (~8.8s) blooming sequence and terminal logs |
| **PAUSE / RESUME** | `Space` | Pauses or resumes the animation |
| **QUALITY** | — | Cycles `LOW` / `HIGH` / `ULTRA` (adjusts mesh density, velvet fibre count, DPR, and bloom) |
| **FULLSCREEN** | `F` | Toggles fullscreen mode for clean screen recording |

Move your pointer gently across the right pane for subtle 3D parallax inspection, or click any file tab in the left editor to browse the real source modules.

---

## Project Architecture

```text
├── index.html                   # 50/50 split-screen layout & editorial typography
├── package.json                 # Local Three.js + Vite dependencies only
├── vite.config.js               # Local dev server & zero-external-dependency build config
└── src/
    ├── main.js                  # Entry point, controls, keyboard shortcuts, FPS loop
    ├── style.css                # Dark botanical IDE & cinematic stage styling
    ├── scene.js                 # WebGLRenderer, studio light rig, UnrealBloomPass, parallax
    ├── animation.js             # 4-phase (~8.8s) bloom timeline & continuous idle loop
    ├── flower.js                # Floral assembly: pistil, stigma, 6 stamens, pollen anthers
    ├── petals.js                # 6 alternating tepals + thousands of batched marginal fibres
    ├── leaves.js                # Growing S-curved stem, spiral lanceolate leaves, 2 lily buds
    ├── particles.js             # GPU floating golden pollen & rose-pearl micro-sparkles
    ├── editor.js                # Live syntax highlighter, ?raw source loader & terminal logs
    └── shaders/
        ├── petalCommon.glsl     # Shared arc-length-preserving petal curvature & wind math
        ├── petal.vert           # Procedural 3D tepal displacement + finite-difference normals
        ├── petal.frag           # Linear-space velvet, crimson papillae, veins, sheen & SSS
        ├── fibre.vert           # GPU-locked marginal hair fibres moving in lockstep with petals
        └── fibre.frag           # Luminous gossamer pink-to-blush fibre shading
```

---

## Recording Tips for Reels

1. Press **`F`** to enter fullscreen on your laptop display.
2. Select **`QUALITY: HIGH`** or **`QUALITY: ULTRA`** depending on your GPU.
3. Start your screen recorder and press **`R`** to capture the full 4-phase bloom from dark initialization through stem growth, unfolding petals, golden stamens, floating pollen, and typography reveal.
