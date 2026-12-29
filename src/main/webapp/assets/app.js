const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.movie-card')];
const emptyState = document.getElementById('emptyState');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2300);
}
function filterTitles(term) {
  let visible = 0;
  cards.forEach(card => {
    const match = (card.dataset.title + ' ' + card.dataset.genre).toLowerCase().includes(term.toLowerCase());
    card.hidden = !match;
    if (match) visible++;
  });
  emptyState.hidden = visible !== 0;
}
searchInput.addEventListener('input', event => filterTitles(event.target.value));
document.querySelectorAll('.genre').forEach(button => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.filter;
    filterTitles(button.dataset.filter);
    document.getElementById('trending').scrollIntoView({behavior:'smooth'});
  });
});
document.getElementById('heroPlay').addEventListener('click', () => showToast('Demo project: video playback is not connected yet.'));
