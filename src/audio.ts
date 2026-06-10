/**
 * Web Audio API synthesizer for interactive cat sounds (Meow, Purr, Hiss).
 * Fully self-contained, no external audio file dependencies.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playMeow() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // We use two oscillators to create a slightly nasal, cute cat-like tone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    // Frequency sweep for standard "Meow": starts low, rises quickly, falls off
    osc1.frequency.setValueAtTime(320, now);
    osc1.frequency.exponentialRampToValueAtTime(800, now + 0.12);
    osc1.frequency.exponentialRampToValueAtTime(450, now + 0.4);

    osc2.frequency.setValueAtTime(325, now);
    osc2.frequency.exponentialRampToValueAtTime(810, now + 0.12);
    osc2.frequency.exponentialRampToValueAtTime(455, now + 0.4);

    // Cute gain envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.25, now + 0.05); // quick attack
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.55); // long release

    // Connect everything
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.6);
    osc2.stop(now + 0.6);
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}

export function playPurr() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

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
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.4, now + 0.1);
    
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
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    modulator.stop(now + 1.2);
    osc.stop(now + 1.2);
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}

export function playHiss() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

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
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.18, now + 0.04); // quick burst
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.45); // decay

    whiteNoiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    whiteNoiseSource.start(now);
    whiteNoiseSource.stop(now + 0.5);
  } catch (e) {
    console.warn("Audio Context blocked or not supported on this platform", e);
  }
}
