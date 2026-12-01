// SUNSPROUT GARDEN — input.js
// Keyboard + mouse, nothing else. Keys and clicks are consumed once
// (takeStart / takePause / takeRestart / takeEndDay) so a single press can
// never fire twice across a screen change.

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseSeen = false;
    this._start = false;
    this._pause = false;
    this._restart = false;
    this._endDay = false;
    this._click = false;
    this._clickX = 0;
    this._clickY = 0;
    this._toolKey = null;
    this._any = false;

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this._any = true;
      this.keys.add(e.code);
      if (e.code === 'Space' || e.code === 'Enter') {
        this._start = true;
        this._endDay = true;
        e.preventDefault();
      }
      if (e.code === 'KeyP' || e.code === 'Escape') this._pause = true;
      if (e.code === 'KeyR') this._restart = true;
      const digit = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8'].indexOf(e.code);
      if (digit >= 0) this._toolKey = digit;
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());

    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - r.left) * (canvas.width / r.width);
      this.mouseY = (e.clientY - r.top) * (canvas.height / r.height);
      this.mouseSeen = true;
    });
    canvas.addEventListener('mousedown', (e) => {
      this._any = true;
      const r = canvas.getBoundingClientRect();
      this._clickX = (e.clientX - r.left) * (canvas.width / r.width);
      this._clickY = (e.clientY - r.top) * (canvas.height / r.height);
      this._click = true;
      this._start = true;
      this.mouseSeen = true;
    });
  }

  /** WASD or arrow keys, as a unit vector (or {x:0,y:0} when idle). */
  moveVector() {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    const len = Math.hypot(x, y);
    if (len === 0) return { x: 0, y: 0 };
    return { x: x / len, y: y / len };
  }

  takeStart() { const v = this._start; this._start = false; return v; }
  /** True once after any key press or click (used to unlock audio). */
  takeAny() { const v = this._any; this._any = false; return v; }
  takePause() { const v = this._pause; this._pause = false; return v; }
  takeRestart() { const v = this._restart; this._restart = false; return v; }
  takeEndDay() { const v = this._endDay; this._endDay = false; return v; }
  takeToolKey() { const v = this._toolKey; this._toolKey = null; return v; }

  /** One mouse click, consumed once; returns canvas coords or null. */
  takeClick() {
    if (!this._click) return null;
    this._click = false;
    return { x: this._clickX, y: this._clickY };
  }
}
