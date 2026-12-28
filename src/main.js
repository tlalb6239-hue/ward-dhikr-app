import './style.css';

const adhkar = [
  {
    category: 'الصباح',
    title: 'أذكار الصباح',
    items: [
      {
        text: 'أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
        count: 1
      },
      {
        text: 'رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.',
        count: 3
      },
      {
        text: 'سبحان الله وبحمده.',
        count: 100
      },
      {
        text: 'أستغفر الله وأتوب إليه.',
        count: 100
      }
    ]
  },
  {
    category: 'المساء',
    title: 'أذكار المساء',
    items: [
      {
        text: 'أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
        count: 1
      },
      {
        text: 'رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.',
        count: 3
      },
      {
        text: 'سبحان الله وبحمده.',
        count: 100
      },
      {
        text: 'أستغفر الله وأتوب إليه.',
        count: 100
      }
    ]
  },
  {
    category: 'أذكار عامة',
    title: 'أذكار متنوعة',
    items: [
      {
        text: 'سبحان الله.',
        count: 33
      },
      {
        text: 'الحمد لله.',
        count: 33
      },
      {
        text: 'الله أكبر.',
        count: 34
      },
      {
        text: 'لا إله إلا الله.',
        count: 100
      }
    ]
  }
];

const today = new Date().toLocaleDateString('en-CA');

function loadData() {
  try {
    return JSON.parse(localStorage.getItem('ward-data')) || {};
  } catch {
    return {};
  }
}

let data = loadData();

if (data.date !== today) {
  data = {
    date: today,
    completed: {},
    totalDays: data.totalDays || 0,
    lastDate: data.lastDate || ''
  };
}

function save() {
  localStorage.setItem('ward-data', JSON.stringify(data));
}

let selected = 'الصباح';

function getTotal() {
  return Object.values(data.completed).reduce((a, b) => a + b, 0);
}

function getTreeLevel() {
  const total = getTotal();
  if (total >= 100) return 5;
  if (total >= 50) return 4;
  if (total >= 25) return 3;
  if (total >= 10) return 2;
  if (total >= 1) return 1;
  return 0;
}

const trees = [
  '🌱',
  '🌿',
  '🪴',
  '🌳',
  '🌳',
  '🌳'
];

function render() {
  const total = getTotal();
  const level = getTreeLevel();
  const current = adhkar.find(x => x.category === selected);

  document.querySelector('#app').innerHTML = `
    <header>
      <div class="brand">
        <span class="logo">🌿</span>
        <div>
          <h1>وِرد</h1>
          <small>رحلتك مع ذكر الله</small>
        </div>
      </div>
      <button class="icon-button" id="notify">🔔</button>
    </header>

    <main>
      <section class="welcome">
        <p>السلام عليكم ورحمة الله وبركاته</p>
        <h2>اجعل لسانك رطباً بذكر الله</h2>
        <p>كل ذكر تقرؤه هو خطوة في رحلتك.</p>
      </section>

      <section class="tree-card">
        <div class="tree-info">
          <span>شجرتك اليوم</span>
          <span class="level">المستوى ${level + 1}</span>
        </div>

        <div class="tree">${trees[level]}</div>

        <h3>${level === 0 ? 'ابدأ بزراعة شجرتك' : 'شجرتك تنمو بذكرك'}</h3>
        <p>واصل الذكر لتنمو شجرتك كل يوم 🌱</p>

        <div class="progress">
          <div style="width:${Math.min(total / 100 * 100, 100)}%"></div>
        </div>

        <small>${total} من 100 ذكر في تقدمك اليومي</small>
      </section>

      <section class="stats">
        <div>
          <strong>${total}</strong>
          <span>الأذكار اليوم</span>
        </div>
        <div>
          <strong>${data.totalDays}</strong>
          <span>أيام الإنجاز</span>
        </div>
      </section>

      <section class="dhikr-section">
        <h2>الأذكار اليومية</h2>
        <div class="tabs">
          ${adhkar.map(item => `
            <button
              class="tab ${selected === item.category ? 'active' : ''}"
              data-category="${item.category}">
              ${item.title}
            </button>
          `).join('')}
        </div>

        <div class="cards">
          ${current.items.map((item, index) => {
            const key = `${selected}-${index}`;
            const done = data.completed[key] || 0;

            return `
              <article class="dhikr-card">
                <div class="dhikr-number">ذكر ${index + 1}</div>
                <p>${item.text}</p>
                <div class="counter-row">
                  <span>العدد: ${done} / ${item.count}</span>
                  <button class="count-button"
                    data-index="${index}"
                    ${done >= item.count ? 'disabled' : ''}>
                    ${done >= item.count ? '✓ اكتمل' : 'سبّح'}
                  </button>
                </div>
                <div class="small-progress">
                  <div style="width:${Math.min(done / item.count * 100, 100)}%"></div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    </main>

    <nav class="bottom-nav">
      <button class="nav-active">🌿<span>الرئيسية</span></button>
      <button id="all-dhikr">📿<span>الأذكار</span></button>
      <button id="reset-day">🔄<span>إعادة اليوم</span></button>
    </nav>
  `;

  document.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => {
      selected = button.dataset.category;
      render();
    });
  });

  document.querySelectorAll('.count-button').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);
      const key = `${selected}-${index}`;
      const item = current.items[index];

      data.completed[key] = (data.completed[key] || 0) + 1;

      const completedAll = adhkar.every(group =>
        group.items.every((entry, i) =>
          (data.completed[`${group.category}-${i}`] || 0) >= entry.count
        )
      );

      if (completedAll && data.lastDate !== today) {
        data.totalDays = (data.totalDays || 0) + 1;
        data.lastDate = today;
      }

      save();
      render();
    });
  });

  document.querySelector('#notify').addEventListener('click', async () => {
    if (!('Notification' in window)) {
      alert('الإشعارات غير مدعومة في هذا المتصفح');
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission === 'granted') {
      new Notification('وِرد 🌿', {
        body: 'حان وقت الأذكار، لا تنسَ وردك اليومي.'
      });
    } else {
      alert('لم يتم السماح بالإشعارات');
    }
  });

  document.querySelector('#all-dhikr').addEventListener('click', () => {
    selected = 'أذكار عامة';
    render();
    window.scrollTo({ top: 500, behavior: 'smooth' });
  });

  document.querySelector('#reset-day').addEventListener('click', () => {
    if (confirm('هل تريد إعادة تقدم اليوم؟')) {
      data.completed = {};
      save();
      render();
    }
  });
}

render();
