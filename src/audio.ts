/**
 * Web Audio API synthesizer for interactive cat sounds (Meow, Purr, Hiss).
 * Fully self-contained, no external audio file dependencies.
 */

let audioCtx: AudioContext | null = null;
let muted = false;

// Initialize from localStorage safely (handling SSR or non-browser envs)
if (typeof window !== 'undefined') {
  try {
    const saved = localStorage.getItem('pawcast_muted');
    muted = saved === 'true';
  } catch (e) {
    console.error('Failed to access localStorage for mute setting:', e);
  }
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('pawcast_muted', value ? 'true' : 'false');
    } catch (e) {
      console.error('Failed to save mute setting to localStorage:', e);
    }
  }
}

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  // Try to resume the context if suspended
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch((err) => {
      console.warn('Could not resume audio context on initialization:', err);
    });
  }
  return audioCtx;
}

// Global user-gesture audio context unlocker for iffy/iframe contexts
if (typeof window !== 'undefined') {
  const resumeAudioCtx = () => {
    try {
      const ctx = getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume()
          .then(() => console.log('🔊 Pawcast AudioContext unlocked & active!'))
          .catch((err) => console.warn('Could not auto-resume audio context:', err));
      }
    } catch (e) {
      // Ignore initial block
    }
  };
  
  // Attach resume triggers on active page interactions
  window.addEventListener('click', resumeAudioCtx, { capture: true, passive: true });
  window.addEventListener('touchstart', resumeAudioCtx, { capture: true, passive: true });
  window.addEventListener('keydown', resumeAudioCtx, { capture: true, passive: true });
}

export function playMeow() {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Always attempt to actively resume the context prior to playback
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // We use two oscillators to create a slightly nasal, cute cat-like tone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    // Frequency sweep for standard "Meow": starts low, rises quickly, falls off
    osc1.frequency.setValueAtTime(320, now);
    osc1.frequency.linearRampToValueAtTime(800, now + 0.12);
    osc1.frequency.linearRampToValueAtTime(450, now + 0.40);

    osc2.frequency.setValueAtTime(325, now);
    osc2.frequency.linearRampToValueAtTime(810, now + 0.12);
    osc2.frequency.linearRampToValueAtTime(455, now + 0.40);

    // Cute gain envelope using linear transitions for cross-browser reliability
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.28, now + 0.06); // quick attack
    gainNode.gain.linearRampToValueAtTime(0.001, now + 0.55); // smooth linear decay

    // Connect everything
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.6);
    osc2.stop(now + 0.6);
    console.log('🐾 Played synthesized cat MEOW!');
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}

export function playPurr() {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // A purr is a low frequency rumble with periodic envelope modulation
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const modulator = ctx.createOscillator();
    const modulatorGain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(28, now); // Low frequency hum

    // Modulator to generate standard 30Hz - 25Hz rumbling rhythm
    modulator.frequency.setValueAtTime(14, now); // Modulator frequency (how fast it purrs)
    modulatorGain.gain.setValueAtTime(0.12, now);

    // Connect modulator to master output volume to create vibration waves
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.45, now + 0.1);
    
    // We create a wave-like amplitude modulation
    modulator.connect(modulatorGain);
    modulatorGain.connect(gainNode.gain);

    // Apply lowpass filter to make it warmer and less buzzy
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(80, now);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    modulator.start(now);
    osc.start(now);

    // Purr for 1.2 seconds
    gainNode.gain.linearRampToValueAtTime(0.001, now + 1.2);
    modulator.stop(now + 1.2);
    osc.stop(now + 1.2);
    console.log('🐾 Played synthesized cat PURR rumble!');
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}

export function playHiss() {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Create a white noise buffer
    const bufferSize = ctx.sampleRate * 0.5; // 0.5 seconds
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoiseSource = ctx.createBufferSource();
    whiteNoiseSource.buffer = noiseBuffer;

    // Make noise sounds sharp using a Highpass filter (cuts low frequencies)
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(3200, now);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.20, now + 0.04); // quick burst
    gainNode.gain.linearRampToValueAtTime(0.001, now + 0.45); // decay

    whiteNoiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    whiteNoiseSource.start(now);
    whiteNoiseSource.stop(now + 0.5);
    console.log('🐾 Played synthesized cat HISS!');
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}
