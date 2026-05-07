class SoundEngine {
  ctx: AudioContext | null = null;
  masterGain: GainNode | null = null;
  muted = false;

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.4;
      this.masterGain.connect(this.ctx.destination);
    } catch(e) {
      console.warn('AudioContext init blocked');
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  playTick() {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1500, this.ctx.currentTime);
    env.gain.setValueAtTime(0, this.ctx.currentTime);
    env.gain.linearRampToValueAtTime(0.5, this.ctx.currentTime + 0.005);
    env.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.03);
    osc.connect(env).connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  playKachunk() {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    filter.Q.value = 2;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0, this.ctx.currentTime);
    env.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 0.01);
    env.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

    noise.connect(filter).connect(env).connect(this.masterGain);
    noise.start();
  }

  playFinalChord() {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    const t = this.ctx.currentTime;
    
    freqs.forEach(freq => {
      if(!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(0.15, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.01, t + 0.8);
      
      osc.connect(env).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  playShimmer() {
    if (this.muted || !this.ctx || !this.masterGain) return;
    for(let i=0; i<6; i++) {
      const delay = Math.random() * 1.5;
      const t = this.ctx.currentTime + delay;
      setTimeout(() => {
        if(!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.frequency.value = 2000 + Math.random() * 2000;
        env.gain.setValueAtTime(0, this.ctx.currentTime);
        env.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.05);
        env.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.4);
        osc.connect(env).connect(this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.5);
      }, delay * 1000);
    }
  }
}

export const soundEngine = new SoundEngine();
