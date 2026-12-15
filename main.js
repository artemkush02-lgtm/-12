const gallery = document.getElementById('projects');
const filters = document.getElementById('filters');
const resultCount = document.getElementById('result-count');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function externalLink(text, url, className) {
  const link = element('a', text, className);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function makeProject(project) {
  const card = element('article', '', 'project');
  card.dataset.category = project.type;

  const image = element('img');
  image.src = project.image;
  image.alt = 'Скриншот проекта «' + project.title + '»';
  image.width = 1280;
  image.height = 720;
  image.loading = 'lazy';

  const content = element('div', '', 'project-content');
  content.append(element('span', project.type, 'category'), element('h3', project.title), element('p', project.text));
  const tags = element('ul', '', 'tags');
  for (const name of project.tech) tags.append(element('li', name));
  content.append(tags);

  const actions = element('div', '', 'actions');
  actions.append(externalLink('Открыть ↗', project.demo, 'primary'));
  if (project.repo) actions.append(externalLink('Код ↗', project.repo));
  content.append(actions);

  const details = element('details', '', 'details');
  const facts = element('dl');
  facts.append(element('dt', 'Чему научился'), element('dd', project.learned), element('dt', 'Что изменилось в проекте'), element('dd', project.feature));
  details.append(element('summary', 'Подробнее'), facts);
  content.append(details);

  card.append(image, content);
  return card;
}

function choose(category) {
  let visible = 0;
  for (const card of gallery.children) {
    card.hidden = category !== 'Все' && card.dataset.category !== category;
    if (!card.hidden) visible += 1;
  }
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  gallery.classList.toggle('filtered', category !== 'Все');
  resultCount.textContent = 'Найдено проектов — ' + visible;
}

for (const project of projects) gallery.append(makeProject(project));
for (const category of ['Все', ...new Set(projects.map(project => project.type))]) {
  const button = element('button', category);
  button.type = 'button';
  button.addEventListener('click', () => choose(category));
  filters.append(button);
}
choose('Все');
