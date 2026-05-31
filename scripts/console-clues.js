(function() {
  'use strict';

  var currentPhase = 0;
  var timerId = null;
  var booted = false;

  /* ── Message Datasets ─────────────────────────────────────── */

  var PHASE_EARLY = [
    'DOM loaded in 234ms',
    'Image asset preloaded: /hero-bg.jpg',
    'Font render: complete',
    'Content delivery pipeline initialized'
  ];

  var PHASE_MID = [
    'Image asset preloaded: /staff-photo-03.jpg [metadata mismatch: 1987/03/14]',
    'Component render cycle #1987 completed.',
    'guest manifest synchronized.',
    'asset integrity check: 1987 files. 1987 verified.'
  ];

  var PHASE_LATE = [
    'h̶e̷l̸p̷ ̸m̴e̵ — Connection reset by 192.168.██.███',
    'guest manifest: 1987 entries. 1987 present. 0 departed.',
    'they\'re still here. all 1987 of them.',
    'do you see them too'
  ];

  /* ── Style constants ──────────────────────────────────────── */

  var STYLE_EARLY = 'color:#888';
  var STYLE_MID  = 'color:#c90';

  var LATE_COLORS = ['#c44', '#b33', '#a22', '#911'];

  /* ── Per-phase tracking ───────────────────────────────────── */

  var emitCounts  = [0, 0, 0, 0];
  var maxEmits    = [0, PHASE_EARLY.length * 2, PHASE_MID.length * 2, PHASE_LATE.length * 2];
  var lastEmit    = [0, 0, 0, 0];
  var minInterval = [0, 25000, 15000, 8000];

  /* ── Helpers ──────────────────────────────────────────────── */

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomLateStyle(isFirst) {
    var color = randomItem(LATE_COLORS);
    if (isFirst) {
      return 'color:' + color + ';font-size:1.1em';
    }
    return 'color:' + color;
  }

  function emitMessage(phase) {
    if (emitCounts[phase] >= maxEmits[phase]) {
      return;
    }

    var message, style;

    if (phase === 1) {
      message = randomItem(PHASE_EARLY);
      style = STYLE_EARLY;
    } else if (phase === 2) {
      message = randomItem(PHASE_MID);
      style = STYLE_MID;
    } else if (phase === 3) {
      message = randomItem(PHASE_LATE);
      style = randomLateStyle(message === PHASE_LATE[0]);
    }

    console.log('%c' + message, style);
    emitCounts[phase] += 1;
    lastEmit[phase] = Date.now();
  }

  /* ── Tick / Timer ─────────────────────────────────────────── */

  function tick() {
    var now = Date.now();
    var p;

    for (p = 1; p <= currentPhase; p += 1) {
      if (emitCounts[p] >= maxEmits[p]) {
        continue;
      }
      if (now - lastEmit[p] >= minInterval[p]) {
        emitMessage(p);
      }
    }
  }

  function startTimer() {
    if (timerId !== null) {
      return;
    }
    timerId = setInterval(tick, 6000);
  }

  /* ── Public API ───────────────────────────────────────────── */

  window.ConsoleClues = {

    /**
     * Upgrade the active narrative phase.
     *   0 = none, 1 = early, 2 = mid, 3 = late.
     * Only upgrades — never downgrades.
     * On upgrade, immediately emits one random message from the
     * new phase's collection and starts the interval timer if
     * this is the first time a phase >= 1 is entered.
     */
    setPhase: function(phase) {
      if (phase <= currentPhase) {
        return;
      }
      currentPhase = phase;
      if (phase >= 1 && phase <= 3) {
        emitMessage(phase);
      }
      if (currentPhase >= 1) {
        startTimer();
      }
    },

    /**
     * Called once at page load.  Immediately logs the first two
     * PHASE_EARLY messages (DOM loaded + Image asset preloaded).
     * Safe to call multiple times — only the first call has effect.
     */
    boot: function() {
      if (booted) {
        return;
      }
      booted = true;

      /* Log the first two early messages (not random) */
      console.log('%c' + PHASE_EARLY[0], STYLE_EARLY);
      emitCounts[1] += 1;
      lastEmit[1] = Date.now();

      console.log('%c' + PHASE_EARLY[1], STYLE_EARLY);
      emitCounts[1] += 1;
      lastEmit[1] = Date.now();
    }
  };
})();
