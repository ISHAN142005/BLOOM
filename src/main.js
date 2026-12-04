import './style.css';
import { createBloomScene } from './scene.js';
import { createBloomTimeline } from './animation.js';
import { createCodeEditor } from './editor.js';

const QUALITY_ORDER = ['LOW', 'HIGH', 'ULTRA'];

function detectDefaultQuality() {
  const cores = navigator.hardwareConcurrency || 4;
  return cores <= 2 ? 'LOW' : 'HIGH';
}

function bootstrap() {
  const canvasHost = document.getElementById('canvas-host');
  const tabsEl = document.getElementById('editor-tabs');
  const codeBodyEl = document.getElementById('code-viewport');
  const terminalEl = document.getElementById('terminal-body');
  const statusPillEl = document.getElementById('status-pill');
  const statusTextEl = document.getElementById('status-text');
  const lineInfoEl = document.getElementById('editor-line-info');
  const fpsEl = document.getElementById('fps-counter');
  const heroCaptionEl = document.getElementById('hero-caption');

  const btnReplay = document.getElementById('btn-replay');
  const btnPause = document.getElementById('btn-pause');
  const btnQuality = document.getElementById('btn-quality');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  const initialQuality = detectDefaultQuality();
  btnQuality.textContent = `QUALITY: ${initialQuality}`;

  const bloomScene = createBloomScene(canvasHost, initialQuality);
  const timeline = createBloomTimeline();

  const editor = createCodeEditor({
    tabsEl,
    codeBodyEl,
    terminalEl,
    statusPillEl,
    statusTextEl,
    lineInfoEl,
    getFibreCount: () => bloomScene.getFibreCount(),
  });

  // Wire unobtrusive controls
  btnReplay.addEventListener('click', () => {
    timeline.replay();
    btnPause.textContent = 'PAUSE';
    btnPause.classList.remove('is-active');
    editor.reset();
  });

  btnPause.addEventListener('click', () => {
    const isPaused = timeline.togglePause();
    btnPause.textContent = isPaused ? 'RESUME' : 'PAUSE';
    btnPause.classList.toggle('is-active', isPaused);
  });

  btnQuality.addEventListener('click', () => {
    const curr = bloomScene.getQuality();
    const next = QUALITY_ORDER[(QUALITY_ORDER.indexOf(curr) + 1) % QUALITY_ORDER.length];
    bloomScene.setQuality(next);
    btnQuality.textContent = `QUALITY: ${next}`;
    editor.refreshTerminal(timeline.getState().seqTime);
  });

  btnFullscreen.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in embedded preview frames
    }
  });

  document.addEventListener('fullscreenchange', () => {
    const inFs = Boolean(document.fullscreenElement);
    btnFullscreen.textContent = inFs ? 'EXIT FULL' : 'FULLSCREEN';
    btnFullscreen.classList.toggle('is-active', inFs);
    bloomScene.resize();
  });

  // Keyboard shortcuts for clean recording (R = replay, Space = pause, F = fullscreen)
  window.addEventListener('keydown', (e) => {
    if (e.target && e.target.tagName === 'BUTTON') return;
    if (e.code === 'Space') {
      e.preventDefault();
      btnPause.click();
    } else if (e.key === 'r' || e.key === 'R') {
      btnReplay.click();
    } else if (e.key === 'f' || e.key === 'F') {
      btnFullscreen.click();
    }
  });

  // Responsive resize observer
  const onResize = () => bloomScene.resize();
  window.addEventListener('resize', onResize);

  // Main animation loop with lightweight FPS meter
  let rafId = 0;
  let lastTime = performance.now();
  let fpsFrames = 0;
  let fpsAccum = 0;

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    const dt = (now - lastTime) / 1000;
    lastTime = now;

    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.5) {
      const fps = Math.round(fpsFrames / fpsAccum);
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      fpsFrames = 0;
      fpsAccum = 0;
    }

    const state = timeline.step(dt);
    bloomScene.render(state.idleTime, state);
    editor.update(state);

    // Smooth typography reveal during Phase 4
    heroCaptionEl.style.opacity = state.titleProgress.toFixed(3);
    heroCaptionEl.style.transform = `translateY(${((1 - state.titleProgress) * 10).toFixed(2)}px)`;
  }

  rafId = requestAnimationFrame(frame);

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    bloomScene.dispose();
  });
}

bootstrap();
