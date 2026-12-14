'use strict';
const language = new URLSearchParams(location.search).get('lang');
if (['pt', 'es', 'fr', 'de'].includes(language) && document.documentElement.lang === 'en') {
  location.replace('./' + language + '/');
}
const form = document.querySelector('form');
const result = document.querySelector('.result');
const field = name => form.elements.namedItem(name);
const number = name => field(name).valueAsNumber;
const minutes = new Intl.NumberFormat(document.documentElement.lang);
const words = JSON.parse(document.getElementById('words').textContent);
function show(title, detail) {
  const box = document.createElement('section');
  const heading = document.createElement('h3');
  const body = document.createElement('p');
  heading.textContent = title;
  body.textContent = detail;
  box.append(heading, body);
  result.append(box);
}
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  result.replaceChildren();
  if (!form.reportValidity()) return;
  function compare(label, actual, target) {
    const delta = number(actual) - number(target);
    show(label, delta === 0 ? words[8] : (delta < 0 ? words[9] : words[10]) + ' ' + minutes.format(Math.abs(delta)) + ' min');
  }
  compare(words[6], 'responseActual', 'responseTarget');
  compare(words[7], 'resolutionActual', 'resolutionTarget');
  result.focus();
});
