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
