// Midnight in Poland on 1 January 2027.
if (Date.now() >= Date.parse('2027-01-01T00:00:00+01:00')) {
  document.querySelectorAll('.bm-teaser, .bm-page main > section').forEach(section => section.remove());
  const notice = document.getElementById('expired');
  if (notice) {
    document.querySelectorAll('.bm-page header nav a[href^="#"]').forEach(link => link.remove());
    notice.hidden = false;
    notice.style.paddingBlock = '5rem';
    document.title = 'Promocja zakończona | Pryzmat Glass';
  }
}
