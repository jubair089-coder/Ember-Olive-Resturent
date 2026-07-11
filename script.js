const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filters .active').classList.remove('active');
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.dish').forEach(dish => {
    dish.classList.toggle('hidden', filter !== 'all' && dish.dataset.category !== filter);
  });
}));

const quotes = [...document.querySelectorAll('.quote')];
let quoteIndex = 0;
function showQuote(index) {
  quotes[quoteIndex].classList.remove('active');
  quoteIndex = (index + quotes.length) % quotes.length;
  quotes[quoteIndex].classList.add('active');
  document.querySelector('#counter').textContent = `0${quoteIndex + 1} / 0${quotes.length}`;
}
document.querySelector('#next').addEventListener('click', () => showQuote(quoteIndex + 1));
document.querySelector('#prev').addEventListener('click', () => showQuote(quoteIndex - 1));

const dateInput = document.querySelector('#date');
dateInput.min = new Date().toISOString().split('T')[0];
document.querySelector('#booking').addEventListener('submit', event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name').trim();
  document.querySelector('#form-message').textContent = `Thank you, ${name}. Your table request has been received.`;
  event.currentTarget.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
