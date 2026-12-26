
/* =========================================================
   BET ON IT! — SOUND ENGINE
   Retro arcade audio generated entirely with JavaScript.
   No external audio files required.
   ========================================================= */

(() => {
  "use strict";

  const Sound = {
    ctx: null,
    masterGain: null,
    musicGain: null,
    sfxGain: null,

    musicEnabled: true,
    sfxEnabled: true,

    musicPlaying: false,
    musicTimer: null,
    musicStep: 0,

    tempo: 112,
    nextNoteTime: 0,

    // Retro arcade scale
    melody: [
      659, 784, 988, 784,
      587, 698, 880, 698,
      523, 659, 784, 659,
      587, 698, 880, 1047
    ],

    bass: [
      131, 131, 196, 196,
      147, 147, 220, 220,
      110, 110, 165, 165,
      147, 147, 220, 220
    ],

    /* -----------------------------------------------------
       INITIALISATION
    ----------------------------------------------------- */

    init() {
      if (this.ctx) return;

      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) {
        console.warn("BET ON IT!: Web Audio is not supported.");
        return;
      }

      this.ctx = new AudioContext();

      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.value = 0.22;
      this.sfxGain.gain.value = 0.65;
      this.masterGain.gain.value = 0.8;

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.updateVolumes();
    },

    async unlock() {
      this.init();

      if (!this.ctx) return;

      if (this.ctx.state === "suspended") {
        try {
          await this.ctx.resume();
        } catch (error) {
          console.warn("Audio could not be started:", error);
        }
      }
    },

    /* -----------------------------------------------------
       CORE SOUND GENERATOR
    ----------------------------------------------------- */

    tone(
      frequency,
      duration = 0.12,
      type = "square",
      volume = 0.25,
      destination = "sfx",
      endFrequency = null
    ) {
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      const oscillator = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(
        Math.max(1, frequency),
        now
      );

      if (endFrequency !== null) {
        oscillator.frequency.exponentialRampToValueAtTime(
          Math.max(1, endFrequency),
          now + duration
        );
      }

      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + duration
      );

      oscillator.connect(gain);

      gain.connect(
        destination === "music"
          ? this.musicGain
          : this.sfxGain
      );

      oscillator.start(now);
      oscillator.stop(now + duration + 0.02);
    },

    noise(duration = 0.12, volume = 0.15) {
      if (!this.ctx) return;

      const length = Math.max(
        1,
        Math.floor(this.ctx.sampleRate * duration)
      );

      const buffer = this.ctx.createBuffer(
        1,
        length,
        this.ctx.sampleRate
      );

      const data = buffer.getChannelData(0);

      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const source = this.ctx.createBufferSource();
      const gain = this.ctx.createGain();

      source.buffer = buffer;

      gain.gain.setValueAtTime(
        volume,
        this.ctx.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + duration
      );

      source.connect(gain);
      gain.connect(this.sfxGain);

      source.start();
      source.stop(this.ctx.currentTime + duration);
    },

    /* -----------------------------------------------------
       SOUND EFFECTS
    ----------------------------------------------------- */

    click() {
      this.tone(660, 0.055, "square", 0.12);
    },

    hover() {
      this.tone(880, 0.035, "square", 0.055);
    },

    cardFlip() {
      this.tone(420, 0.08, "square", 0.18);
      setTimeout(() => {
        this.tone(620, 0.09, "square", 0.15);
      }, 65);
    },

    cardAccept() {
      this.tone(523, 0.09, "square", 0.16);

      setTimeout(() => {
        this.tone(784, 0.13, "square", 0.18);
      }, 90);
    },

    cardDiscard() {
      this.tone(350, 0.13, "sawtooth", 0.15, "sfx", 120);
      this.noise(0.12, 0.07);
    },

    bid() {
      this.tone(523, 0.09, "square", 0.18);

      setTimeout(() => {
        this.tone(659, 0.09, "square", 0.18);
      }, 75);

      setTimeout(() => {
        this.tone(784, 0.14, "square", 0.2);
      }, 150);
    },

    raiseBid() {
      this.tone(660, 0.07, "square", 0.16);

      setTimeout(() => {
        this.tone(880, 0.1, "square", 0.18);
      }, 70);
    },

    pass() {
      this.tone(330, 0.12, "triangle", 0.16);
      this.tone(220, 0.16, "triangle", 0.12);
    },

    timerTick() {
      this.tone(880, 0.045, "square", 0.12);
    },

    timerWarning() {
      this.tone(880, 0.08, "square", 0.2);

      setTimeout(() => {
        this.tone(660, 0.08, "square", 0.2);
      }, 100);
    },

    timerEnd() {
      this.tone(440, 0.25, "sawtooth", 0.2, "sfx", 110);
      setTimeout(() => {
        this.tone(110, 0.35, "square", 0.2);
      }, 180);
    },

    success() {
      const notes = [523, 659, 784, 1047];

      notes.forEach((note, index) => {
        setTimeout(() => {
          this.tone(note, 0.22, "square", 0.2);
        }, index * 100);
      });
    },

    failure() {
      this.tone(330, 0.2, "sawtooth", 0.2);
      setTimeout(() => {
        this.tone(247, 0.25, "sawtooth", 0.18);
      }, 180);
      setTimeout(() => {
        this.tone(165, 0.35, "sawtooth", 0.16);
      }, 380);
    },

    win() {
      const notes = [
        523, 659, 784, 1047,
        784, 1047, 1319
      ];

      notes.forEach((note, index) => {
        setTimeout(() => {
          this.tone(note, 0.3, "square", 0.2);
        }, index * 120);
      });
    },

    lose() {
      this.failure();
    },

    celebration() {
      this.win();

      setTimeout(() => {
        this.tone(1047, 0.3, "triangle", 0.15);
      }, 850);
    },

    startGame() {
      this.tone(392, 0.1, "square", 0.16);

      setTimeout(() => {
        this.tone(523, 0.1, "square", 0.16);
      }, 100);

      setTimeout(() => {
        this.tone(784, 0.2, "square", 0.2);
      }, 200);
    },

    /* -----------------------------------------------------
       BACKGROUND MUSIC
    ----------------------------------------------------- */

    playMusicNote(frequency, time, duration, volume = 0.12) {
      if (!this.ctx || !this.musicEnabled) return;

      const oscillator = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscillator.type = "square";

      oscillator.frequency.setValueAtTime(
        frequency,
        time
      );

      gain.gain.setValueAtTime(0.001, time);

      gain.gain.linearRampToValueAtTime(
        volume,
        time + 0.015
      );

      gain.gain.setValueAtTime(
        volume,
        time + duration * 0.65
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        time + duration
      );

      oscillator.connect(gain);
      gain.connect(this.musicGain);

      oscillator.start(time);
      oscillator.stop(time + duration + 0.02);
    },

    scheduleMusic() {
      if (
        !this.ctx ||
        !this.musicPlaying ||
        !this.musicEnabled
      ) {
        return;
      }

      const beatLength = 60 / this.tempo;
      const stepLength = beatLength / 2;

      while (
        this.nextNoteTime <
        this.ctx.currentTime + 0.12
      ) {
        const step = this.musicStep % this.melody.length;

        this.playMusicNote(
          this.melody[step],
          this.nextNoteTime,
          stepLength * 0.8,
          0.075
        );

        if (step % 2 === 0) {
          this.playMusicNote(
            this.bass[step],
            this.nextNoteTime,
            stepLength * 1.5,
            0.11
          );
        }

        this.nextNoteTime += stepLength;
        this.musicStep++;
      }
    },

    startMusic() {
      this.unlock().then(() => {
        if (!this.ctx || !this.musicEnabled) return;
        if (this.musicPlaying) return;

        this.musicPlaying = true;
        this.musicStep = 0;

        this.nextNoteTime = this.ctx.currentTime + 0.05;

        this.musicTimer = setInterval(() => {
          this.scheduleMusic();
        }, 40);

        this.scheduleMusic();
        this.updateVolumes();
      });
    },

    stopMusic() {
      this.musicPlaying = false;

      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    },

    /* -----------------------------------------------------
       MUSIC AND SFX CONTROLS
    ----------------------------------------------------- */

    updateVolumes() {
      if (!this.ctx) return;

      this.musicGain.gain.setTargetAtTime(
        this.musicEnabled ? 0.22 : 0,
        this.ctx.currentTime,
        0.03
      );

      this.sfxGain.gain.setTargetAtTime(
        this.sfxEnabled ? 0.65 : 0,
        this.ctx.currentTime,
        0.03
      );
    },

    toggleMusic() {
      this.musicEnabled = !this.musicEnabled;

      if (this.musicEnabled) {
        this.startMusic();
      } else {
        this.stopMusic();
      }

      this.updateVolumes();

      return this.musicEnabled;
    },

    toggleSfx() {
      this.sfxEnabled = !this.sfxEnabled;
      this.updateVolumes();

      return this.sfxEnabled;
    },

    setMusic(enabled) {
      this.musicEnabled = Boolean(enabled);

      if (this.musicEnabled) {
        this.startMusic();
      } else {
        this.stopMusic();
      }

      this.updateVolumes();
    },

    setSfx(enabled) {
      this.sfxEnabled = Boolean(enabled);
      this.updateVolumes();
    },

    setMusicVolume(volume) {
      if (!this.ctx) this.init();
      if (!this.ctx) return;

      this.musicGain.gain.setTargetAtTime(
        Math.max(0, Math.min(1, volume)),
        this.ctx.currentTime,
        0.03
      );
    },

    setSfxVolume(volume) {
      if (!this.ctx) this.init();
      if (!this.ctx) return;

      this.sfxGain.gain.setTargetAtTime(
        Math.max(0, Math.min(1, volume)),
        this.ctx.currentTime,
        0.03
      );
    }
  };

  /* -------------------------------------------------------
     GLOBAL ACCESS
  ------------------------------------------------------- */

  window.Sound = Sound;

  // Compatibility aliases for common older sound calls.
  window.playSound = (name, ...args) => {
    if (typeof Sound[name] === "function") {
      Sound[name](...args);
    }
  };

  // Initialise audio on the first user interaction.
  const unlockAudio = () => {
    Sound.unlock();
  };

  document.addEventListener(
    "pointerdown",
    unlockAudio,
    { once: true }
  );

  document.addEventListener(
    "keydown",
    unlockAudio,
    { once: true }
  );

})();
