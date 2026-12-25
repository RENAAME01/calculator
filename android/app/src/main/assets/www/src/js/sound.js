let audioCtx = null;
const AUDIO_STORAGE_KEY = 'god_calc_audio_v1';

const SOUND_PROFILES = ['thock', 'clicky', 'soft'];
const SOUND_PROFILE_LABELS = {
  thock: 'Thock',
  clicky: 'Clicky',
  soft: 'Soft'
};

let soundOn = true;
let hapticsOn = true;
let soundProfile = 'thock';

(function loadAudioPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || 'null');
    if (!saved) return;
    if (typeof saved.soundOn === 'boolean') soundOn = saved.soundOn;
    if (typeof saved.hapticsOn === 'boolean') hapticsOn = saved.hapticsOn;
    if (SOUND_PROFILES.includes(saved.soundProfile)) soundProfile = saved.soundProfile;
  } catch (e) {}
})();

function saveAudioPrefs() {
  try {
    localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify({ soundOn, hapticsOn, soundProfile }));
  } catch (e) {}
}

function toggleSound() {
  soundOn = !soundOn;
  saveAudioPrefs();
  return soundOn;
}

function isSoundOn() {
  return soundOn;
}

function getSoundProfile() {
  return soundProfile;
}

function getSoundProfileLabel() {
  return SOUND_PROFILE_LABELS[soundProfile] || 'Thock';
}

function cycleSoundProfile() {
  const idx = SOUND_PROFILES.indexOf(soundProfile);
  soundProfile = SOUND_PROFILES[(idx + 1) % SOUND_PROFILES.length];
  if (!soundOn) soundOn = true;
  saveAudioPrefs();
  clickSound('fn');
  return soundProfile;
}

function toggleHaptics() {
  hapticsOn = !hapticsOn;
  saveAudioPrefs();
  if (hapticsOn) hapticPulse('fn');
  return hapticsOn;
}

function isHapticsOn() {
  return hapticsOn;
}

function hapticPulse(kind) {
  if (!hapticsOn) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      const ms = kind === 'eq' || kind === 'clr' ? 22 : (kind === 'op' || kind === 'fn' ? 14 : 9);
      navigator.vibrate(ms);
    }
  } catch (e) {}
}

function ensureAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function clickSound(kind) {
  hapticPulse(kind);
  if (!soundOn) return;
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (soundProfile === 'clicky') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'square';
      const f = kind === 'eq' ? 1150 : (kind === 'op' || kind === 'clr' ? 920 : 800);
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.022);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);
      osc.start(now);
      osc.stop(now + 0.03);
      return;
    }

    if (soundProfile === 'soft') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      const f = kind === 'eq' ? 320 : (kind === 'op' || kind === 'clr' ? 260 : 210);
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.03);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.04);
      return;
    }

    // Default: warm mechanical "thock".
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    const f = kind === 'eq' ? 240 : (kind === 'op' || kind === 'clr' ? 200 : 165);
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.04);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    osc.start(now);
    osc.stop(now + 0.052);
  } catch (e) {}
}
