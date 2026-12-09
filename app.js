const CLASS_DATA = {
  warrior:     { color: "#C69B6D", icon: "classicon_warrior" },
  paladin:     { color: "#F48CBA", icon: "classicon_paladin" },
  hunter:      { color: "#AAD372", icon: "classicon_hunter" },
  rogue:       { color: "#FFF468", icon: "classicon_rogue" },
  priest:      { color: "#FFFFFF", icon: "classicon_priest" },
  deathknight: { color: "#C41E3A", icon: "spell_deathknight_classicon" },
  shaman:      { color: "#0070DD", icon: "classicon_shaman" },
  mage:        { color: "#3FC7EB", icon: "classicon_mage" },
  warlock:     { color: "#8788EE", icon: "classicon_warlock" },
  monk:        { color: "#00FF98", icon: "classicon_monk" },
  druid:       { color: "#FF7C0A", icon: "classicon_druid" }
};

const ICON_BASE = "https://zamimg.com" + "/images/wow/icons/large/";

async function loadCharacter() {
  try {
    const res = await fetch('./character.json?t=' + Date.now());
    if (!res.ok) return;
    const c = await res.json();
    const key = (c.class || "warrior").toLowerCase().replace(/\s+/g, "");
    const info = CLASS_DATA[key] || CLASS_DATA.warrior;

    document.documentElement.style.setProperty('--class-color', info.color);
    document.getElementById('class-icon').src = ICON_BASE + info.icon + '.jpg';
    document.getElementById('char-level').textContent = 'Lv ' + (c.level || 1);
    document.getElementById('char-name').textContent = (c.name || 'Hero') + ' (' + (c.faction || '') + ')';
    document.getElementById('char-spec').textContent = (c.race || '') + ' • ' + (c.spec || '') + ' ' + (c.class || '');
    document.getElementById('char-zone').textContent = '📍 ' + (c.zone || 'Unknown') + '  |  🏠 ' + (c.hearthstone || 'Not set');
    document.getElementById('char-prof').textContent = '🛠️ ' + (c.professions || 'None');
  } catch (e) {
    console.warn('Could not load character.json', e);
  }
}

let remoteChecklist = [];

function getCheckedState() {
  try { return JSON.parse(localStorage.getItem('wow_checked') || '{}'); }
  catch { return {}; }
}

function setCheckedState(state) {
  localStorage.setItem('wow_checked', JSON.stringify(state));
}

function getCustomTasks() {
  try { return JSON.parse(localStorage.getItem('wow_custom_tasks') || '[]'); }
  catch { return []; }
}

function setCustomTasks(tasks) {
  localStorage.setItem('wow_custom_tasks', JSON.stringify(tasks));
}

function renderChecklist() {
  const box = document.getElementById('checklist-box');
  const checked = getCheckedState();
  const custom = getCustomTasks();
  box.innerHTML = '';

  const allItems = [
    ...remoteChecklist.map(text => ({ text, isCustom: false })),
    ...custom.map(text => ({ text, isCustom: true }))
  ];

  if (allItems.length === 0) {
    box.innerHTML = '<li>No tasks yet.</li>';
    return;
  }

  allItems.forEach((item, idx) => {
    const li = document.createElement('li');
    const isDone = !!checked[item.text];
    if (isDone) li.classList.add('done');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.id = 'chk-' + idx;
    cb.checked = isDone;
    cb.onchange = () => {
      const st = getCheckedState();
      st[item.text] = cb.checked;
      setCheckedState(st);
      li.classList.toggle('done', cb.checked);
    };

    const lbl = document.createElement('label');
    lbl.htmlFor = 'chk-' + idx;
    lbl.textContent = item.text;

    li.appendChild(cb);
    li.appendChild(lbl);

    if (item.isCustom) {
      const del = document.createElement('button');
      del.className = 'del-note';
      del.textContent = '×';
      del.title = 'Remove custom note';
      del.onclick = () => {
        const updated = getCustomTasks().filter(t => t !== item.text);
        setCustomTasks(updated);
        renderChecklist();
      };
      li.appendChild(del);
    }

    box.appendChild(li);
  });
}

function addCustomTask(e) {
  e.preventDefault();
  const input = document.getElementById('new-task-input');
  const val = input.value.trim();
  if (!val) return;
  const tasks = getCustomTasks();
  if (!tasks.includes(val)) {
    tasks.push(val);
    setCustomTasks(tasks);
  }
  input.value = '';
  renderChecklist();
}

async function loadStatus() {
  try {
    const res = await fetch('./status.json?t=' + Date.now());
    if (!res.ok) return;
    const data = await res.json();
    if (data.tracker) {
      const gold = data.tracker.current_gold || '0g';
      const lvls = data.tracker.levels_gained_week || '+0 levels';
      document.getElementById('tr-gold-lvl').textContent = gold + '  •  ' + lvls;
      document.getElementById('tr-session').textContent = data.tracker.last_session || '—';
      document.getElementById('tr-goal').textContent = data.tracker.active_goal || '—';
    }
    if (data.milestones) {
      document.getElementById('ms-zone').textContent = data.milestones.next_zone || '—';
      document.getElementById('ms-dungeon').textContent = data.milestones.next_dungeon || '—';
      document.getElementById('ms-mount').textContent = data.milestones.mount_goal || '—';
      document.getElementById('ms-skill').textContent = data.milestones.next_major_skill || '—';
    }
    remoteChecklist = Array.isArray(data.checklist) ? data.checklist : [];
    renderChecklist();
  } catch (e) {
    console.warn('Could not load status.json', e);
  }
}


let currentRawMarkdown = '';

function attachCopyButtons() {
  document.querySelectorAll('#content pre').forEach(pre => {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.onclick = () => {
      const code = pre.querySelector('code')?.innerText || pre.innerText;
      navigator.clipboard.writeText(code.trim());
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 1500);
    };
    pre.appendChild(btn);
  });
}

function renderMarkdown(md) {
  if (typeof marked !== 'undefined' && marked.parse) {
    return marked.parse(md);
  }
  return '<pre style="white-space:pre-wrap;font-family:inherit;">' + md.replace(/</g, '&lt;') + '</pre>';
}

async function loadTab(file, btnId) {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('active'));
  document.getElementById(btnId).classList.add('active');
  document.getElementById('search').value = '';
  const contentEl = document.getElementById('content');
  contentEl.innerHTML = 'Loading ' + file + '...';

  try {
    const res = await fetch('./' + file + '?t=' + Date.now());
    if (!res.ok) throw new Error('File not found (' + res.status + ')');
    currentRawMarkdown = await res.text();
    contentEl.innerHTML = renderMarkdown(currentRawMarkdown);
    attachCopyButtons();

    const lastMod = res.headers.get('Last-Modified');
    document.getElementById('last-updated').textContent = lastMod
      ? 'Last updated: ' + new Date(lastMod).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })
      : 'Loaded: ' + file;
  } catch (err) {
    contentEl.innerHTML = '<h2>Could not load <code>' + file + '</code></h2><p>Make sure the file exists in the root folder of your GitHub repository with this exact filename.</p>';
  }
}

function filterContent() {
  const q = document.getElementById('search').value.toLowerCase().trim();
  const contentEl = document.getElementById('content');
  if (!q) {
    contentEl.innerHTML = renderMarkdown(currentRawMarkdown);
    attachCopyButtons();
    return;
  }
  const filteredLines = currentRawMarkdown
    .split('\n')
    .filter(line => line.toLowerCase().includes(q) || line.startsWith('#'));
  contentEl.innerHTML = renderMarkdown(filteredLines.join('\n') || '*No matching results found.*');
  attachCopyButtons();
}

loadCharacter();
loadStatus();
loadTab('patch-notes.md', 'btn-patch');
