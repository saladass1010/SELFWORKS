(function() {
  'use strict';

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  var pageSection = document.body.getAttribute('data-section') || '';
  var anomalyLevel = parseInt(document.body.getAttribute('data-anomaly-level')) || 0;

  var delayTimer = null;
  var intervalTimer = null;
  var subTimeouts = [];
  var appliedTracker = {};
  var currentDepth = 0;

  /* ── Timer helpers ──────────────────────────────────────── */

  function clearAllTimers() {
    if (delayTimer !== null) {
      clearTimeout(delayTimer);
      delayTimer = null;
    }
    if (intervalTimer !== null) {
      clearInterval(intervalTimer);
      intervalTimer = null;
    }
    for (var i = 0; i < subTimeouts.length; i++) {
      clearTimeout(subTimeouts[i]);
    }
    subTimeouts = [];
  }

  function addSub(id) {
    subTimeouts.push(id);
  }

  /* ── Anomaly application ────────────────────────────────── */

  function applyAnomaly(depth) {
    var key = pageSection + '_' + depth;
    if (appliedTracker[key]) { return; }
    appliedTracker[key] = true;

    /* Background corruption */
    if (anomalyLevel >= 3 && depth >= 2) {
      Anomalies.corruptBackground(1);
    }
    if (anomalyLevel >= 4 && depth >= 2) {
      Anomalies.corruptBackground(2);
    }

    switch (pageSection) {

      /* ── MENU ──────────────────────────────────────────── */
      case 'menu': {
        if (depth >= 1) {
          var menuDescs = document.querySelectorAll('.menu-desc');
          if (menuDescs.length >= 1) {
            Anomalies.addMenuGlitch(menuDescs[0], '肉');
          }
          var t1 = setTimeout(function() {
            if (menuDescs.length >= 2) {
              Anomalies.addMenuGlitch(menuDescs[1], '采');
            }
          }, 3000);
          addSub(t1);
        }
        if (depth >= 2) {
          var t2 = setTimeout(function() {
            var descs = document.querySelectorAll('.menu-desc');
            if (descs.length >= 3) {
              Anomalies.addMenuGlitch(descs[2], '夜');
            }
            var menuImages = document.querySelectorAll('.menu-item img');
            for (var mi = 0; mi < menuImages.length; mi++) {
              (function(idx) {
                var t3 = setTimeout(function() {
                  Anomalies.distortImage(menuImages[idx], 1);
                }, idx * 2000);
                addSub(t3);
              })(mi);
            }
          }, 6000);
          addSub(t2);
        }
        break;
      }

      /* ── ABOUT ─────────────────────────────────────────── */
      case 'about': {
        if (depth >= 1) {
          var staffImg = document.querySelector('img[data-staff]');
          if (staffImg) {
            Anomalies.distortImage(staffImg, 2);
          }
        }
        if (depth >= 2) {
          var aboutPs = document.querySelectorAll('.about-text p');
          // No textBreathe — removed per user request
        }
        if (depth >= 3) {
          var staffImgs = document.querySelectorAll('img[data-staff]');
          for (var ai = 0; ai < staffImgs.length; ai++) {
            Anomalies.distortImage(staffImgs[ai], 3);
          }
        }
        break;
      }

      /* ── REVIEWS ───────────────────────────────────────── */
      case 'reviews': {
        if (depth >= 1) {
          var reviewCards = document.querySelectorAll('.review-card');
          for (var rci = 0; rci < reviewCards.length; rci++) {
            (function(idx) {
              var t5 = setTimeout(function() {
                Anomalies.hauntReviewCard(reviewCards[idx]);
              }, idx * 1500);
              addSub(t5);
            })(rci);
          }
        }
        if (depth >= 2) {
          // No textBreathe — removed per user request
        }
        if (depth >= 3) {
          var cards = document.querySelectorAll('.review-card');
          for (var cci = 0; cci < cards.length; cci++) {
            var rot = rand(-0.15, 0.15);
            cards[cci].style.transform = 'rotate(' + rot + 'deg)';
          }
        }
        break;
      }

      /* ── CONTACT ───────────────────────────────────────── */
      case 'contact': {
        if (depth >= 1) {
          var phone = document.getElementById('trigger-phone');
          if (phone) {
            Anomalies.pulsePhone(phone);
          }
        }
        if (depth >= 2) {
          var contactInfo = document.querySelector('.contact-info');
          if (contactInfo) {
            Anomalies.hauntReviewCard(contactInfo);
          }
        }
        if (depth >= 3) {
          var phoneEl = document.getElementById('trigger-phone');
          if (phoneEl) {
            phoneEl.style.fontSize = '1.15rem';
            phoneEl.style.fontWeight = '700';
          }
        }
        break;
      }
    }
  }

  /* ── Page-based anomaly trigger ────────────────────────── */

  function startPageAnomalies() {
    if (anomalyLevel <= 0) { return; }

    /* Set ConsoleClues narrative phase */
    if (anomalyLevel >= 4) {
      ConsoleClues.setPhase(3);
    } else if (anomalyLevel >= 2) {
      ConsoleClues.setPhase(2);
    } else {
      ConsoleClues.setPhase(1);
    }

    /* 1.5 s initial delay then depth = 1 */
    delayTimer = setTimeout(function() {
      currentDepth = 1;
      applyAnomaly(currentDepth);
    }, 1500);

    /* Every 8 s, increase depth (capped at anomalyLevel) */
    intervalTimer = setInterval(function() {
      currentDepth++;
      if (currentDepth > anomalyLevel) { return; }
      applyAnomaly(currentDepth);
    }, 8000);
  }

  /* ── Phone trigger (I SEE YOU overlay) ──────────────────── */

  function setupPhoneTrigger() {
    var phone = document.getElementById('trigger-phone');
    if (!phone) { return; }

    phone.addEventListener('click', function() {
      clearAllTimers();
      replacePageTextWithISeeYou();

      console.log('%cthey see you now', 'color:#600;font-size:1.3em;font-weight:bold');
    });
  }

  function replacePageTextWithISeeYou() {
    document.body.classList.add('iseeyou-static-mode');

    var overlay = document.getElementById('iseeyou-overlay');
    if (overlay) {
      overlay.remove();
    }

    var walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          var parent = node.parentElement;
          if (!parent || !node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest('script, style, noscript')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    var textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    for (var i = 0; i < textNodes.length; i++) {
      var originalLen = textNodes[i].nodeValue.trim().length;
      var repeats = Math.max(8, Math.floor(originalLen / 2));
      var replacement = '';
      for (var r = 0; r < repeats; r++) {
        replacement += 'I SEE YOU ';
      }
      textNodes[i].nodeValue = replacement;
    }
  }

  /* ── Hover residue on all images ────────────────────────── */

  function setupHoverResidue() {
    var imgs = document.querySelectorAll('img');
    var imgArray = Array.prototype.slice.call(imgs);
    Anomalies.setupHoverResidue(imgArray);
  }

  /* ── Global micro-shake timer ────────────────────────────── */

  function setupGlobalShake() {
    setTimeout(function() {
      setInterval(function() {
        if (Math.random() < 0.15) {
          Anomalies.globalMicroShake();
        }
      }, 30000);
    }, 45000);
  }

  /* ── I SEE YOU overlay text layers ──────────────────────── */

  function generateISeeYouLayers() {
    var textLayer = document.getElementById('iseeyou-text-layer');
    var fragmentsLayer = document.getElementById('iseeyou-fragments');

    if (!textLayer || !fragmentsLayer) { return; }

    var fontSizes = ['3rem','4.5rem','6rem','2.5rem','5rem','7rem','3.5rem'];
    var opacities = [0.3,0.5,0.7,0.4,0.6,0.25,0.55];
    var delays = ['0s','-0.2s','-0.5s','-0.8s','-0.3s','-0.6s','-0.1s'];

    for (var i = 0; i < 40; i++) {
      var span = document.createElement('span');
      span.textContent = 'I SEE YOU ';

      span.style.fontSize = fontSizes[Math.floor(Math.random() * fontSizes.length)];
      span.style.opacity = opacities[Math.floor(Math.random() * opacities.length)];
      span.style.animationDelay = delays[Math.floor(Math.random() * delays.length)];
      span.style.animationDuration = rand(1, 3).toFixed(1) + 's';
      span.style.margin = rand(0, 1.5).toFixed(2) + 'rem';

      if (Math.random() < 0.3) {
        span.style.color = '#2A0505';
      }

      textLayer.appendChild(span);
    }

    var fragmentTexts = [
      'established 1987.03.14',
      'all documents in order',
      'they haven\'t aged',
      'they won\'t',
      'guest retention: 100%',
      '0 departed',
      '1987 calls and counting',
      'do not call',
      'they will answer',
      'Cycle #1987 active',
      'all guests still present',
      'ingredients substitution approved'
    ];

    for (var j = 0; j < 15; j++) {
      var frag = document.createElement('span');
      frag.className = 'fragment';
      frag.textContent = fragmentTexts[Math.floor(Math.random() * fragmentTexts.length)];

      frag.style.left = rand(5, 85).toFixed(1) + '%';
      frag.style.top = rand(5, 90).toFixed(1) + '%';
      frag.style.animationDelay = rand(0, 8).toFixed(1) + 's';
      frag.style.animationDuration = rand(6, 14).toFixed(1) + 's';

      fragmentsLayer.appendChild(frag);
    }
  }

  /* ── Init ────────────────────────────────────────────────── */

  function init() {
    ConsoleClues.boot();
    startPageAnomalies();
    setupPhoneTrigger();
    setupHoverResidue();
    setupGlobalShake();
    generateISeeYouLayers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
