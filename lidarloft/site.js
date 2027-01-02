// All downloads and support links also work without JavaScript.
const choices = document.querySelector('.choices');
const buttons = choices.querySelectorAll('button');
choices.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const option of buttons) {
      const active = option === button;
      option.setAttribute('aria-pressed', String(active));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
    }
  });
}

// Match each explanation with its original iPhone screenshot.
const steps = document.querySelectorAll('.steps details');
for (const item of steps) {
  item.querySelector('summary').addEventListener('click', event => {
    if (item.open) return;
    event.preventDefault();
    for (const step of steps) {
      step.open = step === item;
      const id = step.querySelector('summary').getAttribute('aria-controls');
      document.getElementById(id).hidden = !step.open;
    }
  });
}

const demo = document.querySelector('.demo');
const dialog = document.querySelector('dialog');
const player = dialog.querySelector('video');
if (typeof dialog.showModal === 'function') {
  demo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    player.play().catch(() => { /* The native play button stays available. */ });
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.currentTime = 0;
    demo.focus({preventScroll: true});
  });
}
