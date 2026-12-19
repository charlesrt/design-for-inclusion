/* Colours control (WCAG 1.4.8, and the dyslexia "do": let users change the contrast).
   Progressive enhancement: without JavaScript the control stays hidden and the site
   still follows the colours set in the browser or device. */
(function () {
  var root = document.documentElement;
  var box = document.getElementById('colours');
  var choices = [['standard', 'Standard'], ['dark', 'Dark'], ['high', 'High contrast']];
  var saved = null;
  try { saved = window.localStorage.getItem('colours'); } catch (e) {}
  if (!saved && window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches) saved = 'high';
  function apply(c) {
    if (c === 'dark' || c === 'high') root.setAttribute('data-colours', c); else root.removeAttribute('data-colours');
    if (!box) return;
    var buttons = box.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-c') === (c || 'standard')));
  }
  if (box) {
    var label = document.createElement('span');
    label.id = 'colours-label';
    label.textContent = 'Colours:';
    box.appendChild(label);
    box.setAttribute('role', 'group');
    box.setAttribute('aria-labelledby', 'colours-label');
    choices.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = c[1];
      b.setAttribute('data-c', c[0]);
      b.addEventListener('click', function () {
        apply(c[0]);
        try { window.localStorage.setItem('colours', c[0]); } catch (e) {}
      });
      box.appendChild(b);
    });
    box.hidden = false;
  }
  apply(saved);
})();

/* Pictures control. Some people find pictures distracting (low literacy page).
   Progressive enhancement: without JavaScript the pictures show and the control stays hidden. */
(function () {
  var root = document.documentElement;
  var box = document.getElementById('pictures');
  var saved = null;
  try { saved = window.localStorage.getItem('pictures'); } catch (e) {}
  function apply(c) {
    if (c === 'hide') root.setAttribute('data-pictures', 'hide'); else root.removeAttribute('data-pictures');
    if (!box) return;
    var buttons = box.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-c') === (c || 'show')));
  }
  if (box) {
    var label = document.createElement('span');
    label.id = 'pictures-label';
    label.textContent = 'Pictures:';
    box.appendChild(label);
    box.setAttribute('role', 'group');
    box.setAttribute('aria-labelledby', 'pictures-label');
    [['show', 'Show'], ['hide', 'Hide']].forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = c[1];
      b.setAttribute('data-c', c[0]);
      b.addEventListener('click', function () {
        apply(c[0]);
        try { window.localStorage.setItem('pictures', c[0]); } catch (e) {}
      });
      box.appendChild(b);
    });
    box.hidden = false;
  }
  apply(saved);
})();
