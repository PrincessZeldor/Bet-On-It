/* BET ON IT audio engine.
   Synthesised arcade sound effects.
   No external audio files required.
*/

(() => {
  "use strict";

  let audioContext = null;
  let masterGain = null;

  let musicEnabled = true;
  let sfxEnabled = true;

  let musicTimer = null;
  let musicStep = 0;
  let musicRequested = false;

  /* AUDIO INITIALISATION */

  function context() {
    const AudioCtx =
      window.AudioContext ||
      window.webkitAudioContext;

    if (!AudioCtx) return null;

    try {
      if (!audioContext) {
        audioContext = new AudioCtx();

        masterGain = audioContext.createGain();
        masterGain.gain.value = 0.22;
        masterGain.connect(audioContext.destination);
      }

      if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {});
      }

      return audioContext;

    } catch (error) {
      console.warn("Audio unavailable:", error);
      return null;
    }
  }

  /* SYNTHESISED TONES */

  function playTone(
    frequency,
    duration = 0.09,
    type = "square",
    volume = 0.18,
    delay = 0,
    isMusic = false
  ) {
    if (isMusic ? !musicEnabled : !sfxEnabled) {
      return;
    }

    const ctx = context();

    if (!ctx || !masterGain) return;

    const start = ctx.currentTime + delay;
    const length = Math.max(duration, 0.02);

    try {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = type;

      oscillator.frequency.setValueAtTime(
        frequency,
        start
      );

      gain.gain.setValueAtTime(0.0001, start);

      gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume),
        start + Math.min(0.008, length / 3)
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        start + length
      );

      oscillator.connect(gain);
      gain.connect(masterGain);

      oscillator.start(start);
      oscillator.stop(start + length + 0.02);

      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };

    } catch (error) {
      console.warn(
        "Could not play audio tone:",
        error
      );
    }
  }

  /* SOUND SEQUENCES */

  function sequence(
    notes,
    gap = 0.075,
    duration = 0.11
  ) {
    notes.forEach((note, index) => {
      playTone(
        note,
        duration,
        "square",
        0.13,
        index * gap
      );
    });
  }

  /* BACKGROUND MUSIC */

  function stopMusic() {
    musicRequested = false;

    if (musicTimer !== null) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusic() {
    musicRequested = true;

    if (!musicEnabled || musicTimer !== null) {
      return;
    }

    if (!context()) return;

    const notes = [
      261.63,
      329.63,
      392.00,
      329.63,
      293.66,
      349.23,
      440.00,
      349.23
    ];

    const tick = () => {
      if (!musicEnabled) return;

      playTone(
        notes[musicStep % notes.length],
        0.24,
        "triangle",
        0.035,
        0,
        true
      );

      musicStep += 1;
    };

    tick();

    musicTimer = setInterval(tick, 280);
  }

  /* PUBLIC AUDIO CONTROLS */

  window.ArcadeAudio = {

    startMusic,
    stopMusic,

    toggleMusic() {
      musicEnabled = !musicEnabled;

      if (!musicEnabled) {
        if (musicTimer !== null) {
          clearInterval(musicTimer);
          musicTimer = null;
        }

      } else if (musicRequested) {
        startMusic();
      }

      return musicEnabled;
    },

    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      return sfxEnabled;
    },

    /* BUTTON CLICK */

    playClick() {
      playTone(
        660,
        0.045,
        "square",
        0.10
      );
    },

    /* CARD SWIPE */

    playSwipe() {
      sequence(
        [440, 330],
        0.045,
        0.07
      );
    },

    /* CARD REVEAL */

    playReveal() {
      sequence(
        [523.25, 659.25, 783.99],
        0.065,
        0.10
      );
    },

    /* CORRECT ANSWER */

    playCorrect() {
      sequence(
        [659.25, 783.99, 987.77],
        0.055,
        0.09
      );
    },

    /* ERROR */

    playError() {
      sequence(
        [220, 164.81],
        0.10,
        0.12
      );
    },

    /* SCORE INCREASE */

    playScoreUp() {
      sequence(
        [523.25, 659.25, 783.99, 1046.5],
        0.05,
        0.10
      );
    },

    /* TIMER PAUSE */

    playPause(paused) {
      playTone(
        paused ? 330 : 660,
        0.10,
        "triangle",
        0.12
      );
    },

    /* TIMER TICK */

    playTick() {
      playTone(
        880,
        0.025,
        "square",
        0.045
      );
    },

    /* TIMER WARNING */

    playWarningTick() {
      playTone(
        1046.5,
        0.045,
        "square",
        0.09
      );
    },

    /* TIMER BUZZER */

    playBuzzer() {
      sequence(
        [180, 150, 120],
        0.13,
        0.16
      );
    },

    /* WHEEL SPIN */

    playWheelSpin() {
      sequence(
        [330, 392, 494, 587, 698],
        0.11,
        0.09
      );
    },

    /* WHEEL STOP */

    playWheelStop() {
      sequence(
        [587, 784, 988],
        0.07,
        0.12
      );
    },

    /* WINNER CELEBRATION */

    playVictory() {
      sequence(
        [
          523.25,
          659.25,
          783.99,
          1046.5,
          1318.5
        ],
        0.10,
        0.18
      );
    }
  };

  /* UNLOCK AUDIO ON USER INTERACTION */

  const unlock = () => {
    context();
  };

  document.addEventListener(
    "pointerdown",
    unlock,
    {
      once: true,
      passive: true
    }
  );

  document.addEventListener(
    "keydown",
    unlock,
    {
      once: true
    }
  );

})();
