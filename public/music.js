"use strict";
(() => {
  const audio = document.getElementById("theme");
  const toggle = document.getElementById("music-toggle");
  const mute = document.getElementById("music-mute");
  const volume = document.getElementById("music-volume");
  const label = document.getElementById("volume-label");
  const value = document.getElementById("volume-value");
  const status = document.getElementById("music-status");
  if (!audio || !toggle || !mute || !volume || !label || !value || !status) return;
  audio.loop = true;
  audio.volume = 0.55;
  // Some mobile browsers keep volume under device control.
  const adjustable = Math.abs(audio.volume - 0.55) < 0.01;
  audio.controls = false;
  toggle.hidden = false;
  mute.hidden = false;
  if (adjustable) { label.hidden = false; volume.hidden = false; }
  else status.textContent = "Use your device volume controls.";
  function sync() {
    toggle.textContent = audio.paused ? "Play music" : "Pause music";
    toggle.setAttribute("aria-pressed", String(!audio.paused));
    mute.textContent = audio.muted ? "Unmute" : "Mute";
    mute.setAttribute("aria-pressed", String(audio.muted));
    volume.value = String(Math.round(audio.volume * 100));
    value.value = String(Math.round(audio.volume * 100)) + "%";
  }
  toggle.addEventListener("click", async () => {
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); if (adjustable) status.textContent = ""; }
    catch { audio.controls = true; status.textContent = "Music could not start. Try the audio controls."; }
  });
  mute.addEventListener("click", () => { audio.muted = !audio.muted; sync(); });
  volume.addEventListener("input", () => { audio.volume = Number(volume.value) / 100; if (audio.volume > 0) audio.muted = false; sync(); });
  ["play", "pause", "volumechange", "ended"].forEach(event => audio.addEventListener(event, sync));
  audio.addEventListener("error", () => { status.textContent = "Music is unavailable. You can still explore the library."; });
  sync();
})();
