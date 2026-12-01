// SUNSPROUT GARDEN — audio.js
// Every sound is synthesised with WebAudio: no audio files, no network.
// A soft plucked-note tune plays while gardening; short blips mark planting,
// watering, harvesting, coins and the end of a day.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.musicOn = false;
    this._musicTimer = 0;
    this._note = 0;
    // A gentle garden tune: C major pentatonic, one note per beat.
    this._melody = [523, 587, 659, 784, 880, 784, 659, 587, 523, 659, 784, 1047, 880, 784, 659, 523];
  }

  /** Create the audio context on the first user gesture (browsers require it). */
  ensure() {
    if (!this.ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  _tone(freq, dur, type, vol, when = 0) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  _noise(dur, vol, filterFreq) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const gain = this.ctx.createGain();
    gain.gain.value = vol;
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(t0);
  }

  plant() { this._tone(420, 0.12, 'sine', 0.18); this._tone(630, 0.14, 'sine', 0.12, 0.06); }
  water() { this._noise(0.35, 0.12, 1800); this._tone(300, 0.2, 'sine', 0.06); }
  harvest() { this._tone(660, 0.1, 'triangle', 0.16); this._tone(880, 0.16, 'triangle', 0.16, 0.08); }
  coin() { this._tone(988, 0.1, 'square', 0.07); this._tone(1319, 0.22, 'square', 0.07, 0.07); }
  error() { this._tone(180, 0.18, 'sawtooth', 0.08); }
  hoe() { this._noise(0.15, 0.14, 900); }
  dayEnd() {
    [523, 659, 784, 1047].forEach((f, i) => this._tone(f, 0.25, 'triangle', 0.12, i * 0.09));
  }
  seasonChange() {
    [392, 523, 659, 784, 1047].forEach((f, i) => this._tone(f, 0.3, 'triangle', 0.12, i * 0.1));
  }
  win() {
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this._tone(f, 0.35, 'triangle', 0.14, i * 0.12));
  }

  /** Advance the background tune; call once a frame with dt in seconds. */
  musicTick(dt) {
    if (!this.musicOn || !this.ctx) return;
    this._musicTimer -= dt;
    if (this._musicTimer <= 0) {
      this._musicTimer = 0.42;
      const freq = this._melody[this._note % this._melody.length];
      this._note++;
      this._tone(freq, 0.38, 'sine', 0.05);
      if (this._note % 4 === 1) this._tone(freq / 2, 0.5, 'sine', 0.04);
    }
  }
}
