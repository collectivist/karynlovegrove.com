// Fade each tile from its colour field to the artwork once the image has loaded,
// and let Escape close an open About/Contact panel.
document.querySelectorAll('.tile img').forEach(function (img) {
  var tile = img.parentElement;
  function done() { tile.classList.add('loaded'); }
  if (img.complete) done();
  else { img.addEventListener('load', done); img.addEventListener('error', done); }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && document.querySelector('.panel:target')) {
    location.hash = '';
  }
});

// Closing a panel goes to "#", which would jump the grid back to the top.
// Remember where the grid was scrolled and put it back.
var gridY = window.scrollY;
window.addEventListener('scroll', function () {
  if (!document.querySelector('.panel:target')) gridY = window.scrollY;
}, { passive: true });
window.addEventListener('hashchange', function (e) {
  var from = e.oldURL.split('#')[1];
  if (!document.querySelector('.panel:target') && (from === 'about' || from === 'contact')) {
    window.scrollTo(0, gridY);
  }
});
