const fs = require('fs');
const path = require('path');

function generateSoothingLullabyWav(outPath, duration = 15.0) {
  const sampleRate = 44100;
  const numChannels = 2;
  const numSamples = Math.floor(sampleRate * duration);
  const buffer = Buffer.alloc(44 + numSamples * numChannels * 2);

  // WAV Header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * numChannels * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * 2, 28);
  buffer.writeUInt16LE(numChannels * 2, 32);
  buffer.writeUInt16LE(16, 34); // 16-bit
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * numChannels * 2, 40);

  // Warm chord progression across 15 seconds:
  // 0.0 - 3.8s: Gmaj9  (G3, B3, D4, F#4, A4)  - Hook
  // 3.6 - 7.5s: Dmaj7  (D3, A3, C#4, F#4)      - Step 1 (Stop talking)
  // 7.2 - 11.2s: Em9   (E3, G3, B3, D4, F#4)   - Step 2 (Lower volume)
  // 10.9 - 15.0s: Dadd9 (D3, F#3, A3, E4)      - Step 3 & Outro (Anchor)
  const chords = [
    { start: 0.0, end: 3.8, freqs: [196.00, 246.94, 293.66, 369.99, 440.00] },
    { start: 3.6, end: 7.5, freqs: [146.83, 220.00, 277.18, 369.99] },
    { start: 7.2, end: 11.2, freqs: [164.81, 196.00, 246.94, 293.66, 369.99] },
    { start: 10.9, end: 15.0, freqs: [146.83, 185.00, 220.00, 329.63] }
  ];

  // Twinkling music box / celesta bells (pentatonic melody floating above)
  const bellMelody = [
    { t: 0.5, freq: 587.33, amp: 0.16 }, // D5
    { t: 1.2, freq: 739.99, amp: 0.15 }, // F#5
    { t: 2.0, freq: 880.00, amp: 0.14 }, // A5
    { t: 2.8, freq: 659.25, amp: 0.12 }, // E5
    
    // Step 1
    { t: 4.0, freq: 587.33, amp: 0.18 }, // D5
    { t: 4.8, freq: 440.00, amp: 0.14 }, // A4
    { t: 5.6, freq: 493.88, amp: 0.14 }, // B4
    { t: 6.4, freq: 587.33, amp: 0.15 }, // D5
    
    // Step 2
    { t: 7.6, freq: 739.99, amp: 0.18 }, // F#5
    { t: 8.4, freq: 659.25, amp: 0.15 }, // E5
    { t: 9.2, freq: 587.33, amp: 0.14 }, // D5
    { t: 10.0, freq: 440.00, amp: 0.13 }, // A4
    
    // Step 3 / Outro
    { t: 11.4, freq: 880.00, amp: 0.18 }, // A5
    { t: 12.2, freq: 739.99, amp: 0.16 }, // F#5
    { t: 13.0, freq: 587.33, amp: 0.18 }, // D5
    { t: 13.8, freq: 440.00, amp: 0.12 }  // A4
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;

    // Master fade-in and gentle fade-out
    let masterEnv = 1.0;
    if (t < 0.4) masterEnv = t / 0.4;
    if (t > duration - 1.2) masterEnv = Math.max(0, (duration - t) / 1.2);

    // Warm Rhodes electric piano / pad chords with subtle chorus
    let pad = 0;
    for (const c of chords) {
      if (t >= c.start && t <= c.end) {
        let env = 1.0;
        const dtIn = t - c.start;
        const dtOut = c.end - t;
        if (dtIn < 0.5) env = dtIn / 0.5;
        if (dtOut < 0.6) env = Math.min(env, dtOut / 0.6);

        for (let fi = 0; fi < c.freqs.length; fi++) {
          const f = c.freqs[fi];
          // Fundamental sine
          pad += Math.sin(2 * Math.PI * f * t) * 0.08 * env;
          // Soft 2nd harmonic (warmth)
          pad += Math.sin(2 * Math.PI * f * 2 * t) * 0.02 * env;
          // Subtle chorus detune
          pad += Math.sin(2 * Math.PI * (f * 1.002) * t) * 0.03 * env;
        }
      }
    }

    // Music box / celesta bells with gentle exponential decay and resonance
    let bells = 0;
    for (const b of bellMelody) {
      const dt = t - b.t;
      if (dt >= 0 && dt < 1.6) {
        const attack = Math.min(1, dt / 0.008);
        const decay = Math.exp(-dt * 3.2);
        const env = attack * decay * b.amp;
        // Pure tone + glass harmonic
        bells += (
          Math.sin(2 * Math.PI * b.freq * dt) * 0.8 +
          Math.sin(2 * Math.PI * b.freq * 2 * dt) * 0.15 +
          Math.sin(2 * Math.PI * b.freq * 3 * dt) * 0.05
        ) * env;
      }
    }

    // Stereo mix (warm spatial separation)
    const left = (pad * 0.95 + bells * 1.05) * masterEnv * 0.6;
    const right = (pad * 1.05 + bells * 0.95) * masterEnv * 0.6;

    const lInt = Math.max(-32767, Math.min(32767, Math.floor(left * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(right * 32767)));

    const offset = 44 + i * 4;
    buffer.writeInt16LE(lInt, offset);
    buffer.writeInt16LE(rInt, offset + 2);
  }

  fs.writeFileSync(outPath, buffer);
  console.log(`Generated soothing music track (${duration}s): ${outPath}`);
}

const targetPath = path.resolve(__dirname, '..', 'social-media-automation-engine', 'assets', 'sensory_reset_lullaby_music.wav');
generateSoothingLullabyWav(targetPath, 15.0);
