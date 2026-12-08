// A delayed native grant can arrive after a controller is disposed. One weak
// document guard releases only retired canvases, never a replacement owner.
const pointerOwners = new WeakMap(), retiredCanvases = new WeakSet(), guardedDocuments = new WeakSet();
function releaseRetiredLock(doc) {
  const target = doc.pointerLockElement;
  if (target && retiredCanvases.has(target) && !pointerOwners.has(target)) {
    try { doc.exitPointerLock?.(); } catch {}
  }
}
// Mouse capture is an enhancement, never a prerequisite for entering the game.
export function createPointerControls({canvas, getState, enter, pause, look,
  fire, resetInput, modeChanged,
  doc = document, win = window, lockPointer = true}) {
  const owner = {};
  pointerOwners.set(canvas, owner); retiredCanvases.delete(canvas);
  if (!guardedDocuments.has(doc)) {
    guardedDocuments.add(doc);
    doc.addEventListener('pointerlockchange', () => releaseRetiredLock(doc));
  }
  let disposed = false, mode = 'free', wantsLock = false;
  let lastX = null, lastY = null, edgeX = 0;
  const removers = [];
  const listen = (target, name, handler) => {
    target.addEventListener(name, handler);
    removers.push(() => target.removeEventListener(name, handler));
  };
  const locked = () => doc.pointerLockElement === canvas;
  const clearLook = () => { lastX = lastY = null; edgeX = 0; };
  const clearInput = () => { clearLook(); resetInput(); };
  // Capture can be granted during play, so a mode change alone keeps held keys.
  function setMode(next) {
    if (mode !== next) clearLook();
    mode = next; modeChanged(mode);
  }
  // Ask inside a trusted click. Play never waits for the answer: a grant joins through pointerlockchange,
  // and after a refusal (browsers refuse for about a second after Escape releases a lock) the next click asks again.
  function requestLock() {
    if (!lockPointer || mode !== 'free' || locked() || typeof canvas.requestPointerLock !== 'function') return;
    try { canvas.requestPointerLock()?.then?.(() => releaseRetiredLock(doc), () => {}); } catch {}
  }
  function cancel() {
    if (disposed) return;
    wantsLock = false; clearInput();
    if (locked() && pointerOwners.get(canvas) === owner) { try { doc.exitPointerLock?.(); } catch {} }
  }
  function requestPause() {
    const wasPlaying = getState() === 'playing';
    cancel();
    if (wasPlaying) pause();
  }
  function start() {
    if (disposed || getState() === 'playing') return;
    wantsLock = true; clearInput();
    setMode(locked() ? 'locked' : 'free'); enter(mode);
    requestLock();
  }
  listen(doc, 'pointerlockchange', () => {
    if (locked()) {
      if (wantsLock && getState() === 'playing') setMode('locked');
      else { try { doc.exitPointerLock?.(); } catch {} }
    } else if (mode === 'locked') {
      setMode('free'); requestPause();
    }
  });
  listen(doc, 'mousemove', event => {
    if (getState() !== 'playing') return;
    if (mode === 'locked' && locked()) {
      look(event.movementX || 0, event.movementY || 0);
    } else if (mode === 'free' && event.target === canvas) {
      // A resumed round starts with a fresh origin, never a camera jump.
      if (lastX !== null) look(event.clientX - lastX, event.clientY - lastY);
      lastX = event.clientX; lastY = event.clientY;
      const rect = canvas.getBoundingClientRect();
      const band = Math.min(36, rect.width * .08);
      const x = event.clientX - rect.left;
      edgeX = x < band ? -(1 - x / band) : x > rect.width - band ? (x - rect.width + band) / band : 0;
      edgeX = Math.max(-1, Math.min(1, edgeX));
    }
  });
  listen(canvas, 'mousedown', event => {
    if (getState() !== 'playing') return;
    if (event.button === 0) fire(event);
    requestLock();
  });
  // Leaving the canvas, or moving onto the game's own HTML, stops look and edge turning, never play.
  listen(canvas, 'mouseleave', clearLook);
  // A cancelled pointer ends only this controller's look tracking, never held
  // movement from keys, the touch stick or touch buttons.
  listen(doc, 'pointercancel', () => { lastX = lastY = null; edgeX = 0; });
  listen(canvas, 'contextmenu', event => event.preventDefault());
  listen(doc, 'keydown', event => {
    if (event.code === 'Escape') { event.preventDefault(); requestPause(); }
  });
  listen(win, 'blur', requestPause);
  listen(doc, 'visibilitychange', () => { if (doc.hidden) requestPause(); });
  modeChanged(mode);
  return {start, cancel, update(dt) {
    if (getState() === 'playing' && mode === 'free' && edgeX) look(edgeX * 900 * Math.min(Math.max(dt, 0), .05), 0);
  }, get mode() { return mode; },
    dispose() {
      if (disposed) return;
      cancel(); disposed = true; removers.forEach(remove => remove());
      if (pointerOwners.get(canvas) === owner) { pointerOwners.delete(canvas); retiredCanvases.add(canvas); }
      releaseRetiredLock(doc);
    }};
}
