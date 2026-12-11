(() => {
'use strict';
const section = document.querySelector('#game');
if (!section) return;
const cards = Array.from(section.querySelectorAll('.archive-card'));
const filterBar = section.querySelector('.filter-bar');
const controls = section.querySelector('.archive-controls');
if (!filterBar || !controls || !cards.length) return;
const buttons = Array.from(filterBar.querySelectorAll('[data-filter]'));
const moreButton = controls.querySelector('.more-button');
const status = controls.querySelector('.result-count');
const pageSize = 6;
let selected = 'all';
let visibleLimit = pageSize;
function render() {
const matching = cards.filter(card => selected === 'all' || card.dataset.title.includes(selected));
const visible = new Set(matching.slice(0, visibleLimit));
cards.forEach(card => { card.hidden = !visible.has(card); });
buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
status.textContent = matching.length + '作品のうち ' + visible.size + '作品を表示';
moreButton.hidden = visible.size >= matching.length;
}
buttons.forEach(button => button.addEventListener('click', () => {
selected = button.dataset.filter;
visibleLimit = pageSize;
render();
}));
moreButton.addEventListener('click', () => {
const previouslyVisible = cards.filter(card => !card.hidden).length;
visibleLimit += pageSize;
render();
const firstNewCard = cards.filter(card => !card.hidden)[previouslyVisible];
if (firstNewCard) firstNewCard.querySelector('a').focus({ preventScroll: true });
});
render();
filterBar.hidden = false;
controls.hidden = false;
})();

