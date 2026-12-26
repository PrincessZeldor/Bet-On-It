/* Bid-a-List audio engine.
   Synthesised effects avoid external audio files and work after a user gesture. */
(() => {
  "use strict";

  let audioContext = null;
  let musicEnabled = true;
  let sfxEnabled = true;
  let musicTimer = null;
  let musicStep = 0;
  let masterGain = null;

  function context() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioContext) {
      audioContext = new AudioCtx();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.22;
      masterGain.connect(audioContext.destination);
    }
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  }

  function tone(frequency, duration = 0.09, type = "square", volume = 0.18, delay = 0) {
    if (!sfxEnabled) return;
    const ctx = context();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  function sequence(notes, gap = 0.075, duration = 0.11) {
    notes.forEach((note, index) => tone(note, duration, "square", 0.13, index * gap));
  }

  function stopMusic() {
    if (musicTimer !== null) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusic() {
    if (!musicEnabled || musicTimer !== null) return;
    const ctx = context();
    if (!ctx) return;
    const notes = [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23];
    musicTimer = setInterval(() => {
      if (!musicEnabled) return;
      const note = notes[musicStep % notes.length];
      const start = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = note;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.035, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(start);
      osc.stop(start + 0.25);
      musicStep += 1;
    }, 280);
  }

  window.ArcadeAudio = {
    startMusic,
    stopMusic,
    toggleMusic() {
      musicEnabled = !musicEnabled;
      if (musicEnabled) startMusic();
      else stopMusic();
      return musicEnabled;
    },
    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      return sfxEnabled;
    },
    playClick() { tone(660, 0.045, "square", 0.10); },
    playSwipe() { sequence([440, 330], 0.045, 0.07); },
    playReveal() { sequence([523.25, 659.25, 783.99], 0.065, 0.10); },
    playCorrect() { sequence([659.25, 783.99, 987.77], 0.055, 0.09); },
    playError() { sequence([220, 164.81], 0.10, 0.12); },
    playScoreUp() { sequence([523.25, 659.25, 783.99, 1046.5], 0.05, 0.10); },
    playPause(paused) { tone(paused ? 330 : 660, 0.10, "triangle", 0.12); },
    playTick() { tone(880, 0.025, "square", 0.045); },
    playWarningTick() { tone(1046.5, 0.045, "square", 0.09); },
    playBuzzer() { sequence([180, 150, 120], 0.13, 0.16); },
    playWheelSpin() { sequence([330, 392, 494, 587, 698], 0.11, 0.09); },
    playWheelStop() { sequence([587, 784, 988], 0.07, 0.12); },
    playVictory() { sequence([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.10, 0.18); }
  };

  document.addEventListener("pointerdown", () => {
    const ctx = context();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  }, { once: true, passive: true });
})();