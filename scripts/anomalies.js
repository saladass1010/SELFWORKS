(function () {
  'use strict';

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  window.Anomalies = {

    distortImage: function (img, level) {
      img.classList.remove('img-distort-lv1', 'img-distort-lv2', 'img-distort-lv3');
      img.classList.add('img-distort-lv' + level);
    },

    addMenuGlitch: function (desc, extraChar) {
      if (desc.classList.contains('menu-desc-glitched')) {
        return;
      }
      desc.classList.add('menu-desc-glitched');
      desc.setAttribute('data-glitch', extraChar);
    },


    hauntReviewCard: function (card) {
      if (!card.classList.contains('review-card-haunted')) {
        card.classList.add('review-card-haunted');
      }
    },

    globalMicroShake: function () {
      var body = document.body;
      if (body.classList.contains('global-shake')) {
        return;
      }
      body.classList.add('global-shake');
      setTimeout(function () {
        body.classList.remove('global-shake');
      }, 800);
    },

    corruptBackground: function (level) {
      var body = document.body;
      body.classList.remove('bg-corrupted', 'bg-deep-corrupted');
      if (level === 1) {
        body.classList.add('bg-corrupted');
      } else if (level >= 2) {
        body.classList.add('bg-deep-corrupted');
      }
    },

    pulsePhone: function (phoneEl) {
      if (!phoneEl.classList.contains('phone-pulse')) {
        phoneEl.classList.add('phone-pulse');
      }
    },

    setupHoverResidue: function (images) {
      for (var i = 0; i < images.length; i++) {
        (function (img) {
          var hovered = false;
          img.addEventListener('mouseenter', function () {
            if (hovered) {
              return;
            }
            hovered = true;
            var currentFilter = img.style.filter;
            var hue = rand(-8, 8);
            var sat = rand(0.95, 1.08);
            var residue = 'hue-rotate(' + hue + 'deg) saturate(' + sat + ')';
            if (currentFilter && currentFilter !== 'none') {
              img.style.filter = currentFilter + ' ' + residue;
            } else {
              img.style.filter = residue;
            }
          });
        })(images[i]);
      }
    }

  };

})();
