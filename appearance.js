(function () {
  'use strict';
  var key = 'aip-appearance-v1';
  var valid = ['original', 'modern', 'illinois'];
  var root = document.documentElement;
  function apply(value, persist) {
    if (valid.indexOf(value) === -1) return;
    root.setAttribute('data-appearance', value);
    var controls = document.querySelectorAll('.appearance-switch select');
    for (var i = 0; i < controls.length; i++) controls[i].value = value;
    if (persist) { try { localStorage.setItem(key, value); } catch (error) {} }
  }
  var saved = 'original';
  try { saved = localStorage.getItem(key) || 'original'; } catch (error) {}
  apply(valid.indexOf(saved) !== -1 ? saved : 'original', false);
  function sync() { apply(root.getAttribute('data-appearance') || 'original', false); }
  function handle(event) {
    var control = event.target;
    if (control && control.matches && control.matches('.appearance-switch select')) {
      apply(control.value, true);
    }
  }
  document.addEventListener('input', handle);
  document.addEventListener('change', handle);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
  window.addEventListener('pageshow', sync);
  window.addEventListener('storage', function (event) {
    if (event.key === key) apply(event.newValue || 'original', false);
  });
})();
