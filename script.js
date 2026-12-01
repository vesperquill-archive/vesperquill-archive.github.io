
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');

if (nav && menu) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });
}

const chaptersScript = document.createElement('script');
chaptersScript.src = 'chapters.js';

chaptersScript.onload = () => {
  const grid = document.getElementById('chapter-grid');
  const search = document.getElementById('search');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');

  if (!grid || !search || !count || !empty ||
      !Array.isArray(window.CHAPTERS)) return;


  const ranges = [
    {
      label: 'Act I',
      title: 'This Love Is Like a Curse',
      subtitle: 'Chapters 1–72',
      min: 1,
      max: 72
    },
    {
      label: 'Act II',
      title: 'Despair Is Tinged with Ash',
      subtitle: 'Chapters 73–163',
      min: 73,
      max: 163
    },
    {
      label: 'Act III',
      title: 'That Grave Bears No Name',
      subtitle: 'Chapters 164–246',
      min: 164,
      max: 246
    },
    {
      label: 'Act IV',
      title: 'The Wolf Recites Poems Every Night',
      subtitle: 'Chapters 247–Present',
      min: 247,
      max: Infinity
    }
  ];
    {
      label: 'Act IV',
      title: 'The Wolf Recites Poems Every Night',
      subtitle: 'Chapters 247–Present',
      min: 247,
      max: Infinity
    },
    {
      label: 'Act III',
      title: 'That Grave Bears No Name',
      subtitle: 'Chapters 164–246',
      min: 164,
      max: 246
    },
    {
      label: 'Act II',
      title: 'Despair Is Tinged with Ash',
      subtitle: 'Chapters 73–163',
      min: 73,
      max: 163
    },
    {
      label: 'Act I',
      title: 'This Love Is Like a Curse',
      subtitle: 'Chapters 2–72',
      min: 2,
      max: 72
    },
    {
      label: 'Chapter 1',
      title: 'Chapter 1',
      subtitle: 'Before Act I',
      min: 1,
      max: 1
    }
  ];

  let selected = 3;

  const tabs = document.createElement('div');
  tabs.className = 'chapter-tabs';
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', 'Choose an act');

  const buttons = ranges.map((range, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chapter-tab';
    button.textContent = range.label;

    button.addEventListener('click', () => {
      selected = index;
      search.value = '';
      render();
    });

    tabs.append(button);
    return button;
  });

  const controls = search.closest('.controls');

  if (controls) {
    controls.insertAdjacentElement('afterend', tabs);
  } else {
    grid.parentNode.insertBefore(tabs, grid);
  }

  grid.style.display = 'block';

  function createActSection(range, items) {
    const section = document.createElement('section');

    section.style.cssText = `
      background: #faf6f2;
      border: 1px solid #e4d5d7;
      border-radius: 14px;
      padding: 24px;
      margin: 20px 0;
      color: #68525a;
    `;

    const heading = document.createElement('div');

    heading.style.cssText = `
      text-align: center;
      padding: 12px 0 22px;
      border-bottom: 1px solid #e4d5d7;
      margin-bottom: 8px;
    `;

    heading.innerHTML = `
      <div style="color:#ae906b;margin-bottom:16px;">
        ❦ ────────── ❦
      </div>

      <div style="color:#98717d;font-size:12px;
                  letter-spacing:1px;">
        THE FORGOTTEN FIELD
      </div>

      <h3 style="color:#874e60;margin:16px 0;">
        ${range.label.toUpperCase()}
      </h3>

      <h2 style="color:#874e60;font-family:Georgia,serif;
                 font-size:23px;font-style:italic;
                 margin:12px 0;">
        ${range.title}
      </h2>

      <p style="color:#98717d;font-size:14px;margin:0;">
        ${range.subtitle}
      </p>
    `;

    section.append(heading);

    items.forEach(c => {
      const card = document.createElement('a');
      card.href = c.href;

      card.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        padding: 15px 0;
        border-bottom: 1px solid #eadfe0;
        text-decoration: none;
        color: #68525a;
      `;

      const details = document.createElement('div');
      details.style.flex = '1';

      const title = document.createElement('div');
      title.textContent = c.title;
      title.style.cssText = `
        font-size: 15px;
        font-weight: 500;
      `;

      const description = document.createElement('div');
      description.textContent = c.description || '';
      description.style.cssText = `
        font-size: 12px;
        color: #98717d;
        margin-top: 5px;
        line-height: 1.5;
      `;

      const link = document.createElement('span');
      link.textContent = `${c.status || 'Read chapter'} →`;
      link.style.cssText = `
        font-size: 12px;
        color: #874e60;
        flex-shrink: 0;
      `;

      details.append(title, description);
      card.append(details, link);
      section.append(card);
    });

    const ornament = document.createElement('div');
    ornament.textContent = '❦ ────────── ❦';
    ornament.style.cssText = `
      text-align: center;
      color: #ae906b;
      margin-top: 24px;
    `;

    section.append(ornament);
    grid.append(section);
  }

  function render() {
    const q = search.value.trim().toLowerCase();

    buttons.forEach((button, i) => {
      button.classList.toggle('active', i === selected && !q);
      button.setAttribute(
        'aria-pressed',
        String(i === selected && !q)
      );
    });

    grid.replaceChildren();

    const visibleRanges = q ? ranges : [ranges[selected]];
    let total = 0;

    visibleRanges.forEach(range => {
      const items = window.CHAPTERS.filter(c => {
        const number = Number(c.number);

        const matchesRange =
          number >= range.min && number <= range.max;

        const matchesSearch = [
          c.number,
          c.title,
          c.description,
          ...(c.tags || []),
          range.label,
          range.title
        ].join(' ').toLowerCase().includes(q);

        return matchesRange && matchesSearch;
      });

      items.sort((a, b) => {
        return range.min === 247
          ? Number(b.number) - Number(a.number)
          : Number(a.number) - Number(b.number);
      });

      total += items.length;

      if (items.length) {
        createActSection(range, items);
      }
    });

    count.textContent =
      `${total} ${total === 1 ? 'chapter' : 'chapters'}`;

    empty.hidden = total > 0;

    if (!total) {
      empty.textContent = q
        ? 'No chapters match your search. Try another word ♡'
        : 'No chapters have been uploaded in this act yet ♡';
    }
  }

  search.addEventListener('input', render);
  render();
};

document.body.append(chaptersScript);
