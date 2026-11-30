const topics = document.querySelector('#topics');
const slide = document.querySelector('#slide');
const page = document.querySelector('#page');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');

function add(parent, tag, content, className) {
  const element = document.createElement(tag);
  if (content !== undefined) element.textContent = content;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

const topicNames = ['표지', '비전과 적용 일정', '수업 시간 배당', '핵심 개정 사항', '수업과 평가', '포용과 학교 지원', '새 학년도 점검'];
const topicButtons = topicNames.map((name, index) => {
  const button = add(topics, 'button', name, 'topic');
  button.type = 'button';
  button.addEventListener('click', () => show(index));
  return button;
});

function definitions(parent, items, size = 2) {
  const list = add(parent, 'dl');
  for (let index = 0; index < items.length; index += size) {
    add(list, 'dt', items[index]);
    add(list, 'dd', items.slice(index + 1, index + size).join(' · '));
  }
}

function timetable(lines) {
  const wrap = add(slide, 'div', undefined, 'table-wrap');
  wrap.tabIndex = 0;
  wrap.setAttribute('role', 'region');
  wrap.setAttribute('aria-label', '학년군별 수업 시간 표');
  const table = add(wrap, 'table');
  const headings = add(add(table, 'thead'), 'tr');
  lines.slice(1, 6).forEach(value => { add(headings, 'th', value).scope = 'col'; });
  const body = add(table, 'tbody');
  for (let index = 6; index < 51; index += 5) {
    const row = add(body, 'tr');
    add(row, 'th', lines[index]).scope = 'row';
    lines.slice(index + 1, index + 5).forEach(value => add(row, 'td', value));
  }
  lines.slice(51).forEach(value => add(slide, 'p', value));
}

let current = 0;
function show(index) {
  current = index;
  const [title, ...lines] = slides[index].lines;
  slide.replaceChildren();
  add(slide, 'h3', title).id = 'slide-title';

  switch (index) {
    case 0:
      add(slide, 'p', lines[0], 'lead');
      add(slide, 'p', lines[1]);
      break;
    case 1:
      add(slide, 'p', lines[0], 'lead');
      definitions(slide, lines.slice(1, 7));
      add(slide, 'p', lines[7]);
      definitions(slide, lines.slice(8), 3);
      break;
    case 2:
      add(slide, 'p', lines[0], 'lead');
      timetable(lines);
      break;
    case 3:
      for (const start of [0, 5, 10]) {
        add(slide, 'h4', lines[start]);
        definitions(slide, lines.slice(start + 1, start + 5));
      }
      add(slide, 'p', lines[15], 'lead');
      break;
    case 4:
    case 5: {
      const start = index === 4 ? 1 : 0;
      if (start) add(slide, 'p', lines[0]);
      for (const offset of [start, start + 7]) {
        add(slide, 'h4', lines[offset]);
        definitions(slide, lines.slice(offset + 1, offset + 7));
      }
      break;
    }
    case 6: {
      const list = add(slide, 'ol');
      for (let offset = 0; offset < lines.length; offset += 3) {
        const item = add(list, 'li');
        add(item, 'strong', lines[offset + 1]);
        add(item, 'p', lines[offset + 2]);
      }
      break;
    }
  }

  topicButtons.forEach((button, offset) => {
    button.setAttribute('aria-current', String(index === offset));
  });
  page.textContent = (index + 1) + ' / ' + slides.length;
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

previous.addEventListener('click', () => {
  show(current - 1);
  if (previous.disabled) next.focus({ preventScroll: true });
});
next.addEventListener('click', () => {
  show(current + 1);
  if (next.disabled) previous.focus({ preventScroll: true });
});
show(0);

