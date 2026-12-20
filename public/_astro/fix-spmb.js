/* ==========================================================================
   FIX-SPMB.JS — Section 04 / SPMB & Simulasi Biaya (#spmb)
   Ensures Three.js 3D Globe resizes cleanly once mounted and keeps
   Interactive Flow Diagram SVG wires (.sj-wires) synced with final layout.
   ========================================================================== */
(function () {
  "use strict";

  function triggerLayoutSync() {
    window.dispatchEvent(new Event("resize"));
  }

  function initSpmbFixes() {
    var spmb = document.getElementById("spmb");
    if (!spmb) return;

    var radar = spmb.querySelector(".sj-radar");
    var stream = spmb.querySelector(".sj-stream");

    /* 1. Sync .sj-wires SVG after stylesheets & web fonts settle */
    if (stream) {
      requestAnimationFrame(function () {
        requestAnimationFrame(triggerLayoutSync);
      });
      setTimeout(triggerLayoutSync, 180);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          requestAnimationFrame(triggerLayoutSync);
        });
      }
    }

    /* 2. Ensure 3D Globe canvas gets real dimensions immediately on mount */
    if (radar) {
      var syncGlobe = function () {
        var globe = radar.querySelector(".sj-globe");
        if (!globe) return;
        radar.classList.add("has-globe");
        radar.classList.remove("globe-wait");
        /* Force ResizeObserver & Three.js WebGLRenderer to recalculate */
        requestAnimationFrame(function () {
          triggerLayoutSync();
          setTimeout(triggerLayoutSync, 120);
        });
      };

      if (radar.querySelector(".sj-globe")) {
        syncGlobe();
      } else {
        var obs = new MutationObserver(function () {
          if (radar.querySelector(".sj-globe")) {
            syncGlobe();
            obs.disconnect();
          }
        });
        obs.observe(radar, { childList: true });

        /* Fallback guard: if WebGL fails silently, don't leave .globe-wait hiding the 2D SVG */
        setTimeout(function () {
          if (!radar.querySelector(".sj-globe") && radar.classList.contains("globe-wait")) {
            radar.classList.remove("globe-wait");
          }
        }, 5000);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSpmbFixes);
  } else {
    initSpmbFixes();
  }
})();
