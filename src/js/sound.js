let audioCtx = null;
let soundOn = true;

// Toggles synthesized mechanical key audio on or off.
function toggleSound() {
  soundOn = !soundOn;
  return soundOn;
}

// Plays a short pitch-bent triangle pulse tuned by key type.
function clickSound(kind) {
  if (!soundOn) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'triangle';
    const f = kind === 'eq' ? 240 : (kind === 'op' || kind === 'clr' ? 200 : 165);
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.038);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.start(now);
    osc.stop(now + 0.05);
  } catch (e) {}
}
