'use strict';

/* ════════════════════════════════════════
   MOCK DATA
   ════════════════════════════════════════ */

const CURRENT_USER = {
  id: 0,
  name: 'Carlos López',
  shortName: 'Carlos',
  photo: 'https://i.pravatar.cc/300?img=33',
  level: 'medio', levelLabel: 'Nivel Medio',
  category: '6ª',
  bio: 'Jugador de pádel apasionado. Me encanta jugar los fines de semana.',
  wins: 18, matches: 31, rank: 142,
};

const PLAYERS = [
  {
    id: 1,
    name: 'Ana García', age: 28,
    category: '6ª',
    level: 'medio', levelLabel: 'Nivel Medio',
    location: 'Chamberí',
    distance: 0.8,
    photo: 'https://i.pravatar.cc/400?img=5',
    bio: 'Llevo 3 años en el pádel. ¡Me lo tomo en serio pero siempre me divierto!',
    schedule: ['Sáb 10:00–12:00', 'Dom 09:00–11:00'],
    preferredCourt: 'Club Pádel Madrid Centro',
    gameMode: 'doubles',
    party: {
      max: 4,
      members: [
        { name: 'Ana', photo: 'https://i.pravatar.cc/100?img=5' },
        { name: 'Javier', photo: 'https://i.pravatar.cc/100?img=13' },
      ]
    },
    wins: 15, matches: 23, rating: 4.8,
    autoReplies: [
      '¡Hola! Me alegra el match 😊 ¿Te va bien el sábado a las 10?',
      'Jugamos en Club Pádel Madrid Centro, ¿lo conoces?',
      'Somos 4 ya, ¡esto se pone serio! 🎾',
      'Te mando el link de reserva ahora.',
      '¡Nos vemos en la pista! 💪',
    ],
    groupReplies: [
      '¡Ya somos 4! El partido está completo 🎉',
      'Propongo el sábado a las 10:00 en Club Pádel Madrid Centro',
      '¿Alguien necesita pala prestada? 😄',
      '¡Va a ser un partidazo!',
    ],
  },
  {
    id: 2,
    name: 'Miguel Torres', age: 32,
    category: '4ª',
    level: 'avanzado', levelLabel: 'Avanzado',
    location: 'Salamanca',
    distance: 1.4,
    photo: 'https://i.pravatar.cc/400?img=11',
    bio: 'Ex tenista reconvertido al pádel. Busco rival para singles competitivos.',
    schedule: ['Lun–Vie 18:00–20:00', 'Sáb 09:00–11:00'],
    preferredCourt: 'Sport Center Chamberí',
    gameMode: 'singles',
    party: {
      max: 2,
      members: [
        { name: 'Miguel', photo: 'https://i.pravatar.cc/100?img=11' },
      ]
    },
    wins: 34, matches: 45, rating: 4.6,
    autoReplies: [
      '¡Hola! ¿A qué nivel juegas exactamente?',
      'Yo juego bastante competitivo, espero que no te moleste 😄',
      '¿Quedamos el sábado a las 9 en Sport Center Chamberí?',
      '¡Trato hecho! Nos vemos ahí.',
      '¡Que ganas de un buen partido! 🏆',
    ],
    groupReplies: [],
  },
  {
    id: 3,
    name: 'Laura Martínez', age: 25,
    category: '8ª',
    level: 'iniciacion', levelLabel: 'Iniciación',
    location: 'Arganzuela',
    distance: 0.5,
    photo: 'https://i.pravatar.cc/400?img=9',
    bio: 'Empecé hace 6 meses y me enganché. ¡Busco gente con ganas de pasarlo bien!',
    schedule: ['Sáb y Dom 11:00–13:00'],
    preferredCourt: 'PadelMax Retiro',
    gameMode: 'doubles',
    party: {
      max: 4,
      members: [
        { name: 'Laura', photo: 'https://i.pravatar.cc/100?img=9' },
      ]
    },
    wins: 3, matches: 12, rating: 4.9,
    autoReplies: [
      '¡Qué ilusión el match! 🥳 Soy bastante principiante, aviso jaja',
      'Pero tengo mucha energía y ganas de aprender',
      '¿Te va bien el domingo a las 11 en PadelMax Retiro?',
      '¡Genial! Somos ya 3 para el partido 🎾',
      'Nos vemos el domingo entonces 😊',
    ],
    groupReplies: [
      '¡El partido está completo! Somos 4 🎉',
      'Jugamos el domingo a las 11:00 en PadelMax Retiro',
      '¡Va a ser divertidísimo! 🥳',
      'Nos vemos allí, ¡a pasarlo bien!',
    ],
  },
  {
    id: 4,
    name: 'Carlos Ruiz', age: 35,
    category: '7ª',
    level: 'medio', levelLabel: 'Nivel Medio',
    location: 'Retiro',
    distance: 2.1,
    photo: 'https://i.pravatar.cc/400?img=15',
    bio: 'Jugador casual cerca del Retiro. ¡Solo queda 1 hueco en mi partido!',
    schedule: ['Vie 20:00–22:00', 'Sáb 16:00–18:00'],
    preferredCourt: 'PadelMax Retiro',
    gameMode: 'doubles',
    party: {
      max: 4,
      members: [
        { name: 'Carlos', photo: 'https://i.pravatar.cc/100?img=15' },
        { name: 'Elena',  photo: 'https://i.pravatar.cc/100?img=25' },
        { name: 'Pablo',  photo: 'https://i.pravatar.cc/100?img=17' },
      ]
    },
    wins: 8, matches: 19, rating: 4.5,
    autoReplies: [
      '¡Por fin! Eres el cuarto jugador, ¡el partido está completo! 🎾',
      'Jugamos el sábado a las 16:00 en PadelMax Retiro',
      '¡Ya somos 4! Va a ser un buen partido.',
      'Te añado al grupo para coordinar todo.',
      '¡Nos vemos el sábado! 💪',
    ],
    groupReplies: [
      '¡Somos 4! El partido está completo 🏆',
      'Confirmado: Sábado 16:00 en PadelMax Retiro',
      'Elena y Pablo ya confirmaron también',
      '¡Va a ser épico! 🎾🎾🎾🎾',
    ],
  },
  {
    id: 5,
    name: 'Sofía Pérez', age: 30,
    category: '3ª',
    level: 'avanzado', levelLabel: 'Avanzado',
    location: 'Hortaleza',
    distance: 3.2,
    photo: 'https://i.pravatar.cc/400?img=20',
    bio: 'Juego a nivel provincial. Busco sparring serio para entrenamientos.',
    schedule: ['Lun/Mié/Vie 07:00–09:00'],
    preferredCourt: 'Pádel Factory Hortaleza',
    gameMode: 'singles',
    party: {
      max: 2,
      members: [
        { name: 'Sofía', photo: 'https://i.pravatar.cc/100?img=20' },
      ]
    },
    wins: 52, matches: 67, rating: 4.7,
    autoReplies: [
      '¿Juegas de forma competitiva? Yo entreno 3 días por semana.',
      'Si te va el reto, quedamos esta semana en Pádel Factory',
      'Martes o jueves por la mañana me viene bien.',
      '¡Perfecto! ¿7:00 te parece bien?',
      '¡Nos vemos en la pista, a dar caña! 🔥',
    ],
    groupReplies: [],
  },
  {
    id: 6,
    name: 'Javier López', age: 27,
    category: '6ª',
    level: 'medio', levelLabel: 'Nivel Medio',
    location: 'Chamberí',
    distance: 1.8,
    photo: 'https://i.pravatar.cc/400?img=13',
    bio: 'Trabajo en Chamberí. Organizo partidos de dobles entre semana.',
    schedule: ['Mar y Jue 13:00–15:00', 'Sáb 17:00–19:00'],
    preferredCourt: 'Sport Center Chamberí',
    gameMode: 'doubles',
    party: {
      max: 4,
      members: [
        { name: 'Javier', photo: 'https://i.pravatar.cc/100?img=13' },
        { name: 'Rosa',   photo: 'https://i.pravatar.cc/100?img=47' },
      ]
    },
    wins: 11, matches: 28, rating: 4.4,
    autoReplies: [
      '¡Hola! ¿Juegas por la zona de Chamberí?',
      'Tenemos un partido el sábado a las 17:00 en Sport Center',
      '¿Te apuntas? Ya somos 3 ahora 🎾',
      'Te mando los detalles por aquí',
      '¡Nos vemos el sábado! 🙌',
    ],
    groupReplies: [
      '¡Ya somos 4! Partido confirmado 🎉',
      'Sábado 17:00 en Sport Center Chamberí',
      'Rosa también confirmó ya',
      '¡Va a ser un gran partido de dobles!',
    ],
  },
  {
    id: 7,
    name: 'Elena Navarro', age: 33,
    category: '7ª',
    level: 'medio', levelLabel: 'Nivel Medio',
    location: 'Tetuán',
    distance: 4.5,
    photo: 'https://i.pravatar.cc/400?img=25',
    bio: 'Solo puedo por las mañanas entre semana. Nivel tranquilo, ¡pero me lo paso genial!',
    schedule: ['Lun–Jue 10:00–12:00'],
    preferredCourt: 'Sport Center Chamberí',
    gameMode: 'singles',
    party: {
      max: 2,
      members: [
        { name: 'Elena', photo: 'https://i.pravatar.cc/100?img=25' },
      ]
    },
    wins: 7, matches: 16, rating: 4.8,
    autoReplies: [
      '¡Hola! Solo puedo entre semana por las mañanas, ¿te va?',
      '¿El martes a las 10 en Sport Center Chamberí?',
      '¡Genial! Nos vemos el martes entonces.',
      '¿Tienes pala o necesitas alquilar?',
      '¡Hasta el martes! 🎾',
    ],
    groupReplies: [],
  },
  {
    id: 8,
    name: 'Pablo Sánchez', age: 22,
    category: '8ª',
    level: 'iniciacion', levelLabel: 'Iniciación',
    location: 'Vallecas',
    distance: 0.9,
    photo: 'https://i.pravatar.cc/400?img=17',
    bio: 'Universitario aprendiendo pádel. Buena condición del fútbol. ¡Venid a enseñarme! 😄',
    schedule: ['Sáb y Dom todo el día'],
    preferredCourt: 'Indoor Padel Las Rosas',
    gameMode: 'doubles',
    party: {
      max: 4,
      members: [
        { name: 'Pablo', photo: 'https://i.pravatar.cc/100?img=17' },
      ]
    },
    wins: 1, matches: 5, rating: 5.0,
    autoReplies: [
      '¡MATCH!! Soy bastante malo te aviso jaja 😅',
      'Pero aprendo rápido, ¡te lo juro!',
      '¿El sábado en Indoor Padel Las Rosas?',
      'Todo el día libre, tú dices la hora.',
      '¡Mola mucho, quedamos! 🙌',
    ],
    groupReplies: [
      '¡Somos 4! 🎉 ¡Qué hype!',
      'Indoor Padel Las Rosas el sábado, ¿a qué hora quedamos?',
      'Yo digo las 11, ¿os va?',
      '¡Va a ser épico aunque yo juegue fatal! 😂',
    ],
  },
];

const COURTS = [
  { id:1, name:'Club Pádel Madrid Centro', address:'C/ Goya, 45 · Salamanca', distance:1.2, price:14, rating:4.9, ratingCount:234, courts:6, slots:3, facilities:['Vestuarios','Bar','Parking','Tienda','Academia'], gradient:'linear-gradient(135deg,#667eea,#764ba2)', icon:'🏟️', hours:'07:00 – 23:00', phone:'+34 91 234 56 78', mapX:'55%', mapY:'45%' },
  { id:2, name:'PadelMax Retiro',           address:'Av. Mediterráneo, 12 · Retiro',  distance:2.4, price:10, rating:4.7, ratingCount:189, courts:4, slots:1, facilities:['Vestuarios','Máquinas','LED'],              gradient:'linear-gradient(135deg,#f093fb,#f5576c)', icon:'🎾', hours:'08:00 – 22:00', phone:'+34 91 345 67 89', mapX:'70%', mapY:'65%' },
  { id:3, name:'Sport Center Chamberí',     address:'C/ Fuencarral, 78 · Chamberí',  distance:0.7, price:12, rating:4.5, ratingCount:156, courts:3, slots:5, facilities:['Gimnasio','Vestuarios','Cafetería'],         gradient:'linear-gradient(135deg,#4facfe,#00f2fe)', icon:'🏋️', hours:'06:30 – 23:30', phone:'+34 91 456 78 90', mapX:'38%', mapY:'30%' },
  { id:4, name:'Indoor Padel Las Rosas',    address:'Ctra. Vallecas, 102 · Vallecas', distance:5.8, price:8,  rating:4.3, ratingCount:98,  courts:8, slots:7, facilities:['Indoor','Parking','Bar'],                   gradient:'linear-gradient(135deg,#43e97b,#38f9d7)', icon:'🏠', hours:'09:00 – 22:00', phone:'+34 91 567 89 01', mapX:'75%', mapY:'75%' },
  { id:5, name:'Pádel Factory Hortaleza',   address:'Arturo Soria, 220 · Hortaleza', distance:7.3, price:9,  rating:4.6, ratingCount:203, courts:10,slots:4, facilities:['Indoor','Outdoor','Vestuarios','Pro Shop'],  gradient:'linear-gradient(135deg,#fa709a,#fee140)', icon:'⚡', hours:'07:00 – 23:00', phone:'+34 91 678 90 12', mapX:'25%', mapY:'20%' },
];

/* ════════════════════════════════════════
   STATE
   ════════════════════════════════════════ */
const state = {
  currentView: 'home',
  players: [],           // mutable deep-copy of PLAYERS
  filteredPlayers: null,
  playerIndex: 0,
  levelFilter: 'all',
  matches: [],
  messages: {},
  activeChat: null,
  activeChatIsGroup: false,
  autoReplyIndex: {},
  schedulerOpen: false,
};

/* ════════════════════════════════════════
   INIT
   ════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('header-avatar').src = CURRENT_USER.photo;
  document.getElementById('prof-avatar').src    = CURRENT_USER.photo;
});

function login() {
  document.getElementById('auth-screen').classList.remove('active');
  document.getElementById('app-screen').classList.add('active');
  initApp();
}
function logout() {
  document.getElementById('app-screen').classList.remove('active');
  document.getElementById('auth-screen').classList.add('active');
}
function showRegister() {
  document.getElementById('login-form').classList.add('hidden');
  document.getElementById('register-form').classList.remove('hidden');
}
function showLogin() {
  document.getElementById('register-form').classList.add('hidden');
  document.getElementById('login-form').classList.remove('hidden');
}

function initApp() {
  state.players = JSON.parse(JSON.stringify(PLAYERS));

  document.getElementById('header-avatar').src    = CURRENT_USER.photo;
  document.getElementById('notif-badge').classList.add('show');
  document.getElementById('user-greeting').textContent = CURRENT_USER.shortName + ' 👋';
  document.getElementById('hero-level').textContent    = CURRENT_USER.levelLabel;
  document.getElementById('prof-name').textContent     = CURRENT_USER.name;
  document.getElementById('prof-level').textContent    = CURRENT_USER.levelLabel;
  document.getElementById('prof-bio').textContent      = CURRENT_USER.bio;
  document.getElementById('prof-avatar').src           = CURRENT_USER.photo;
  document.getElementById('ps-matches').textContent    = CURRENT_USER.matches;
  document.getElementById('ps-wins').textContent       = CURRENT_USER.wins;
  document.getElementById('ps-rank').textContent       = '#' + CURRENT_USER.rank;
  document.getElementById('st-matches').textContent    = CURRENT_USER.matches;
  document.getElementById('st-wins').textContent       = CURRENT_USER.wins;

  renderHomePlayers();
  renderHomeCourts();
  buildCards();
  renderCourts(COURTS);
  renderMapPins();
  seedDemoMatches();
  renderMatches();
  navigate('home');
}

/* ════════════════════════════════════════
   NAVIGATION
   ════════════════════════════════════════ */
function navigate(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelector(`.nav-btn[data-view="${view}"]`)?.classList.add('active');
  state.currentView = view;
  if (view === 'explore') buildCards();
  if (view === 'matches') renderMatches();
}

/* ════════════════════════════════════════
   HOME
   ════════════════════════════════════════ */
function renderHomePlayers() {
  document.getElementById('home-players').innerHTML = PLAYERS.slice(0,6).map(p => `
    <div class="mini-player" onclick="navigate('explore')">
      <img class="mini-av" src="${p.photo}" alt="${p.name}" loading="lazy">
      <div class="mini-name">${p.name.split(' ')[0]}</div>
      <div class="mini-dist"><i class="fas fa-location-dot" style="color:var(--green);font-size:10px"></i> ${p.distance} km</div>
    </div>
  `).join('');
}
function renderHomeCourts() {
  document.getElementById('home-courts').innerHTML = COURTS.slice(0,4).map(c => `
    <div class="mini-court" onclick="navigate('courts')">
      <div class="mini-court-img" style="background:${c.gradient}">${c.icon}</div>
      <div class="mini-court-info">
        <div class="mini-court-name">${c.name}</div>
        <div class="mini-court-meta">
          <span><i class="fas fa-star" style="color:#F39C12;font-size:10px"></i> ${c.rating}</span>
          <span>${c.distance} km</span>
          <span>${c.price}€/h</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ════════════════════════════════════════
   EXPLORE / SWIPE
   ════════════════════════════════════════ */
function getPool() {
  const base = state.filteredPlayers || state.players;
  return base.slice(state.playerIndex);
}

function buildCards() {
  const stack   = document.getElementById('cards-stack');
  const noCards = document.getElementById('no-cards');
  const btns    = document.getElementById('swipe-btns');
  const pool    = getPool();

  if (!pool.length) {
    stack.innerHTML = '';
    noCards.classList.add('visible');
    btns.style.display = 'none';
    return;
  }
  noCards.classList.remove('visible');
  btns.style.display = '';

  stack.innerHTML = pool.slice(0, 3).map((p, i) => buildCardHTML(p, i)).join('');
  document.getElementById('explore-count').textContent =
    pool.length + ' jugador' + (pool.length !== 1 ? 'es' : '') + ' cerca de ti';

  const front = stack.querySelector('.player-card');
  if (front) attachDrag(front);
  updateSwipeBtnLabel(pool[0]);
}

function getCategoryColor(cat) {
  const n = parseInt(cat);
  if (n >= 7) return '#27AE60';
  if (n >= 5) return '#2980B9';
  if (n >= 3) return '#E67E22';
  return '#8E44AD';
}

function buildCardHTML(player, idx) {
  const filled   = player.party.members.length;
  const total    = player.party.max;
  const spots    = total - filled;
  const pct      = Math.round(filled / total * 100);
  const catColor = getCategoryColor(player.category);
  const isDoubles = player.gameMode === 'doubles';
  const modeIcon  = isDoubles ? 'fa-users' : 'fa-user';
  const modeLabel = isDoubles ? 'Parejas (2vs2)' : '1 vs 1';
  const likeLabel = isDoubles ? '🎾 UNIRSE' : '💚 MATCH';

  const slotsHTML = Array.from({ length: total }, (_, i) => {
    if (i < filled) {
      const m = player.party.members[i];
      return `<div class="pslot filled"><img src="${m.photo}" alt="${m.name}"><span>${m.name}</span></div>`;
    }
    return `<div class="pslot empty"><i class="fas fa-plus"></i><span>Libre</span></div>`;
  }).join('');

  const schedHTML = player.schedule.map(s =>
    `<div class="detail-row"><i class="fas fa-clock"></i>${s}</div>`
  ).join('');

  const spotsText = spots === 0
    ? '<span style="color:var(--text3)">Completo</span>'
    : spots === 1
      ? `<span class="urgent-txt">¡Último lugar disponible!</span>`
      : `<span style="color:var(--green-d)">${spots} lugares disponibles · ¡Únete!</span>`;

  return `
    <div class="player-card${idx === 0 ? ' is-front' : ''}" data-id="${player.id}">
      <div class="indicator ind-like">${likeLabel}</div>
      <div class="indicator ind-dislike">✖ PASAR</div>

      <div class="card-photo" style="background-image:url('${player.photo}')">
        <div class="card-photo-grad"></div>
        <div class="card-cat-badge" style="background:${catColor}">${player.category} Categoría</div>
        <div class="card-photo-info">
          <h3>${player.name}, ${player.age}</h3>
          <div class="card-mini-stats">
            <span><i class="fas fa-star" style="color:#F1C40F"></i> ${player.rating}</span>
            <span><i class="fas fa-trophy" style="color:#F39C12"></i> ${player.wins} victorias</span>
            <span><i class="fas fa-table-tennis-paddle-ball"></i> ${player.matches} partidos</span>
          </div>
        </div>
      </div>

      <div class="card-body">
        <div class="card-mode-row">
          <span class="mode-pill ${player.gameMode}">
            <i class="fas ${modeIcon}"></i> ${modeLabel}
          </span>
          <span class="mode-pill cat" style="color:${catColor};border-color:${catColor}20;background:${catColor}15">
            ${player.category} Cat.
          </span>
        </div>

        <div class="card-detail-rows">
          <div class="detail-row"><i class="fas fa-location-dot"></i>${player.location} · ${player.distance} km</div>
          <div class="detail-row"><i class="fas fa-table-tennis-paddle-ball"></i>${player.preferredCourt}</div>
          ${schedHTML}
        </div>

        <div class="card-party">
          <div class="party-head">
            <span class="party-label">${isDoubles ? 'Partido de dobles' : 'Partido individual'}</span>
            <span class="party-count" style="color:${spots <= 1 ? 'var(--red)' : 'var(--green-d)'}">
              ${filled}/${total} <small>jugadores</small>
            </span>
          </div>
          <div class="party-slots">${slotsHTML}</div>
          <div class="party-bar"><div class="party-bar-fill" style="width:${pct}%"></div></div>
          <div class="party-spots-text">${spotsText}</div>
        </div>
      </div>
    </div>
  `;
}

function updateSwipeBtnLabel(player) {
  const yesBtnIcon = document.querySelector('.sw-yes i');
  if (!yesBtnIcon || !player) return;
  yesBtnIcon.className = player.gameMode === 'doubles' ? 'fas fa-table-tennis-paddle-ball' : 'fas fa-heart';
}

function attachDrag(card) {
  let startX = 0, currentX = 0, isDragging = false;
  const threshold = 90;

  function onStart(x) { startX = x; isDragging = true; card.classList.add('dragging'); card.style.transition = 'none'; }
  function onMove(x) {
    if (!isDragging) return;
    currentX = x - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX * 0.07}deg)`;
    const like    = card.querySelector('.ind-like');
    const dislike = card.querySelector('.ind-dislike');
    like.style.opacity    = currentX > 40  ? Math.min(currentX / threshold, 1) : 0;
    dislike.style.opacity = currentX < -40 ? Math.min(-currentX / threshold, 1) : 0;
  }
  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
    card.classList.remove('dragging');
    card.style.transition = '';
    if (Math.abs(currentX) >= threshold) {
      doSwipe(currentX > 0 ? 'right' : 'left');
    } else {
      card.style.transform = '';
      card.querySelector('.ind-like').style.opacity    = 0;
      card.querySelector('.ind-dislike').style.opacity = 0;
    }
    currentX = 0;
  }

  card.addEventListener('mousedown',  e => onStart(e.clientX));
  document.addEventListener('mousemove', e => isDragging && onMove(e.clientX));
  document.addEventListener('mouseup',   () => isDragging && onEnd());
  card.addEventListener('touchstart', e => onStart(e.touches[0].clientX), { passive: true });
  card.addEventListener('touchmove',  e => { e.preventDefault(); onMove(e.touches[0].clientX); }, { passive: false });
  card.addEventListener('touchend',   () => onEnd());
}

function doSwipe(direction) {
  const pool  = getPool();
  if (!pool.length) return;
  const player = pool[0];
  const stack  = document.getElementById('cards-stack');
  const front  = stack.querySelector('.player-card');
  if (!front) return;

  front.classList.add(direction === 'right' ? 'fly-right' : direction === 'left' ? 'fly-left' : 'fly-up');
  state.playerIndex++;

  setTimeout(() => {
    front.remove();

    if (direction === 'right' || direction === 'super') {
      // Add user to party
      player.party.members.push({ name: CURRENT_USER.shortName, photo: CURRENT_USER.photo });
      const spots = player.party.max - player.party.members.length;

      if (spots === 0) {
        // PARTY FULL → confirmed match
        state.matches.push({ player, status: 'confirmed', isParty: player.gameMode === 'doubles',
          scheduledDate: player.schedule[0], scheduledTime: '', scheduledCourt: player.preferredCourt });
        state.messages[player.id]    = [];
        state.autoReplyIndex[player.id] = 0;
        updateMatchBadge();
        triggerMatchCelebration(player, true);
      } else {
        // Joined but not full yet
        state.matches.push({ player, status: 'pending', isParty: player.gameMode === 'doubles',
          scheduledDate: null, scheduledTime: null, scheduledCourt: player.preferredCourt });
        state.messages[player.id]    = state.messages[player.id] || [];
        state.autoReplyIndex[player.id] = state.autoReplyIndex[player.id] || 0;
        updateMatchBadge();
        const label = player.gameMode === 'doubles' ? 'dobles' : 'singles';
        showToast(`🎾 Te uniste al partido de ${player.name.split(' ')[0]}. Quedan ${spots} lugar${spots !== 1 ? 'es' : ''}.`);
      }
    } else {
      showToast('Pasaste a ' + player.name.split(' ')[0]);
    }

    buildCards();
  }, 380);
}

function resetCards() {
  state.playerIndex = 0;
  state.filteredPlayers = null;
  state.players = JSON.parse(JSON.stringify(PLAYERS));
  buildCards();
}

function filterLevel(btn, level) {
  document.querySelectorAll('.chips-row .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  state.levelFilter = level;
  state.playerIndex = 0;
  state.filteredPlayers = level === 'all' ? null : state.players.filter(p => p.level === level);
  buildCards();
}

/* ════════════════════════════════════════
   MATCH CELEBRATION
   ════════════════════════════════════════ */
let boomPlayer = null, boomIsParty = false;

function triggerMatchCelebration(player, isPartyFull) {
  boomPlayer   = player;
  boomIsParty  = isPartyFull;
  const filled = player.party.members.length;
  const total  = player.party.max;

  document.getElementById('boom-my-av').src    = CURRENT_USER.photo;
  document.getElementById('boom-their-av').src = player.photo;
  document.getElementById('boom-name').textContent = player.name.split(' ')[0];

  if (isPartyFull && player.gameMode === 'doubles') {
    document.getElementById('boom-badge-text').textContent = '¡PARTIDO COMPLETO! 🏆';
    document.getElementById('boom-title').textContent      = '¡A por ello!';
    document.getElementById('boom-desc').innerHTML =
      `El partido de <strong>${player.name.split(' ')[0]}</strong> está completo. ¡Ya sois ${total}!`;
    document.getElementById('boom-chat-btn').innerHTML = '<i class="fas fa-comments"></i> Abrir chat grupal';
  } else {
    document.getElementById('boom-badge-text').textContent = '¡ES UN MATCH! 🎾';
    document.getElementById('boom-title').textContent      = '¡Perfecto!';
    document.getElementById('boom-desc').innerHTML =
      `Tú y <strong>${player.name.split(' ')[0]}</strong> queréis jugar juntos`;
    document.getElementById('boom-chat-btn').innerHTML = '<i class="fas fa-comments"></i> Chatear ahora';
  }

  document.getElementById('match-boom').classList.remove('hidden');
  spawnConfetti();
}

function closeBoom() { document.getElementById('match-boom').classList.add('hidden'); boomPlayer = null; clearConfetti(); }
function openChatFromBoom() { const p = boomPlayer; closeBoom(); openChat(p, boomIsParty && p?.gameMode === 'doubles'); }

function spawnConfetti() {
  const c = document.getElementById('confetti-container');
  c.innerHTML = '';
  const colors = ['#27AE60','#2ECC71','#F39C12','#E74C3C','#9B59B6','#2980B9','#F1C40F'];
  for (let i = 0; i < 60; i++) {
    const d = document.createElement('div');
    d.className = 'confetti-piece';
    d.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;animation-duration:${1.5+Math.random()*2}s;animation-delay:${Math.random()*.5}s;border-radius:${Math.random()>.5?'50%':'2px'}`;
    c.appendChild(d);
  }
}
function clearConfetti() { document.getElementById('confetti-container').innerHTML = ''; }

/* ════════════════════════════════════════
   COURTS
   ════════════════════════════════════════ */
function renderCourts(list) {
  document.getElementById('courts-list').innerHTML = list.map(c => `
    <div class="court-card">
      <div class="court-banner" style="background:${c.gradient}">
        <span style="font-size:40px">${c.icon}</span>
        <div class="court-avail-badge" style="${c.slots === 0 ? 'color:var(--red)' : c.slots <= 2 ? 'color:#E67E22' : 'color:var(--green-d)'}">
          ${c.slots === 0 ? '✖ Completo' : c.slots + ' pistas libres'}
        </div>
      </div>
      <div class="court-info">
        <div class="court-name">${c.name}</div>
        <div class="court-addr"><i class="fas fa-location-dot"></i>${c.address}</div>
        <div class="court-meta">
          <div class="court-meta-item"><i class="fas fa-star court-star"></i>${c.rating} (${c.ratingCount})</div>
          <div class="court-meta-item"><i class="fas fa-route"></i>${c.distance} km</div>
          <div class="court-meta-item"><i class="fas fa-clock"></i>${c.hours}</div>
        </div>
        <div class="court-tags">${c.facilities.map(f=>`<span class="court-tag">${f}</span>`).join('')}</div>
      </div>
      <div class="court-footer">
        <div class="court-price">${c.price}€ <span>/ hora</span></div>
        <button class="btn-reserve" onclick="reserveCourt(${c.id})">Reservar</button>
      </div>
    </div>
  `).join('');
}

function searchCourts(q) {
  const ql = q.toLowerCase().trim();
  const f  = ql ? COURTS.filter(c => c.name.toLowerCase().includes(ql) || c.address.toLowerCase().includes(ql) || c.facilities.some(x => x.toLowerCase().includes(ql))) : COURTS;
  renderCourts(f);
  document.querySelector('.courts-hdr .sub-text').textContent = f.length + ' cancha' + (f.length !== 1 ? 's' : '') + ' encontrada' + (f.length !== 1 ? 's' : '');
}

function toggleView(type) {
  document.getElementById('courts-list').classList.toggle('hidden', type === 'map');
  document.getElementById('map-view').classList.toggle('hidden', type === 'list');
  document.getElementById('tgl-list').classList.toggle('active', type === 'list');
  document.getElementById('tgl-map').classList.toggle('active', type === 'map');
}

function renderMapPins() {
  document.getElementById('map-pins-container').innerHTML = `<div class="map-you-pin"></div>` +
    COURTS.map(c => `
      <div class="map-pin" style="left:${c.mapX};top:${c.mapY}" onclick="showToast('📍 ${c.name} · ${c.distance} km · ${c.price}€/h')">
        <div class="map-pin-icon" style="background:${c.gradient}">🎾</div>
        <div class="map-pin-label">${c.price}€/h</div>
      </div>
    `).join('');
}

function reserveCourt(id) {
  const c = COURTS.find(x => x.id === id);
  if (!c) return;
  showToast(c.slots === 0 ? '❌ Esta cancha está completa' : '✅ Reserva enviada en ' + c.name + '!');
}

/* ════════════════════════════════════════
   MATCHES
   ════════════════════════════════════════ */
function seedDemoMatches() {
  const p1 = JSON.parse(JSON.stringify(PLAYERS.find(p => p.id === 2)));
  const p2 = JSON.parse(JSON.stringify(PLAYERS.find(p => p.id === 5)));

  state.matches.push({ player: p1, status: 'confirmed', isParty: false, scheduledDate: 'Sábado 10 Mayo', scheduledTime: '10:00', scheduledCourt: 'Sport Center Chamberí' });
  state.matches.push({ player: p2, status: 'pending',   isParty: false, scheduledDate: 'Dom 11 Mayo',    scheduledTime: '07:00', scheduledCourt: 'Pádel Factory Hortaleza' });

  state.messages[p1.id] = [
    { from:'them', text:'¡Hola! ¿A qué nivel juegas exactamente?', time:'10:23' },
    { from:'me',   text:'Nivel medio, llevo 2 años', time:'10:41' },
    { from:'them', text:'Perfecto. ¿El sábado a las 10 en Sport Center?', time:'10:45' },
    { from:'me',   text:'¡Confirmado! Nos vemos 🎾', time:'10:46' },
  ];
  state.messages[p2.id] = [
    { from:'them', text:'¿Juegas de forma competitiva?', time:'Ayer' },
    { from:'me',   text:'Nivel medio, aunque me gusta esforzarme', time:'Ayer' },
  ];
  state.autoReplyIndex[p1.id] = 3;
  state.autoReplyIndex[p2.id] = 1;
  updateMatchBadge();
}

function renderMatches() {
  const upcoming = state.matches.filter(m => m.status === 'confirmed');
  const pending  = state.matches.filter(m => m.status === 'pending');

  document.getElementById('tab-upcoming').innerHTML = upcoming.length
    ? upcoming.map(m => matchCardHTML(m)).join('') : emptyTab('📅','Sin partidos confirmados','Acepta propuestas o únete a partidos en Explorar.');
  document.getElementById('tab-pending').innerHTML  = pending.length
    ? pending.map(m => matchCardHTML(m)).join('')  : emptyTab('⏳','Sin partidos pendientes','Cuando te unas a un partido aparecerá aquí.');
  document.getElementById('tab-history').innerHTML  = emptyTab('🏆','Aún sin historial','Tus partidos terminados aparecerán aquí.');

  document.getElementById('pending-badge').textContent = pending.length || '';
  document.getElementById('pending-badge').style.display = pending.length ? '' : 'none';
}

function matchCardHTML(m) {
  const p = m.player;
  const statusLabel = m.status === 'confirmed' ? 'Confirmado ✓' : 'Pendiente';
  const statusClass = m.status === 'confirmed' ? 'status-confirmed' : 'status-pending';
  const isGroup     = m.isParty;
  const modeIcon    = isGroup ? '<i class="fas fa-users"></i>' : '<i class="fas fa-user"></i>';
  const schedHTML   = m.scheduledDate ? `
    <div class="match-schedule">
      <span><i class="fas fa-calendar"></i>${m.scheduledDate}</span>
      ${m.scheduledTime ? `<span><i class="fas fa-clock"></i>${m.scheduledTime}</span>` : ''}
      <span><i class="fas fa-location-dot"></i>${m.scheduledCourt}</span>
    </div>` : '';
  return `
    <div class="match-card">
      <div class="match-top">
        <img class="match-av" src="${p.photo}" alt="${p.name}">
        <div class="match-info">
          <div class="match-name">${p.name}</div>
          <div class="match-detail">${modeIcon} ${p.levelLabel} · ${p.distance} km · ${p.category} Cat.</div>
        </div>
        <div class="match-status-badge ${statusClass}">${statusLabel}</div>
      </div>
      ${schedHTML}
      <div class="match-actions">
        <button class="btn-chat" onclick="openChat(getPlayerById(${p.id}), ${isGroup && m.status==='confirmed'})">
          <i class="fas fa-comments"></i> ${isGroup ? 'Chat grupal' : 'Chat'}
        </button>
        ${m.status === 'pending' ? `<button class="btn-confirm" onclick="confirmMatch(${p.id})"><i class="fas fa-check"></i> Confirmar</button>` : ''}
        <button class="btn-cancel" onclick="cancelMatch(${p.id})"><i class="fas fa-times"></i></button>
      </div>
    </div>
  `;
}

function emptyTab(icon, title, text) {
  return `<div class="empty-tab"><div class="ei">${icon}</div><h3>${title}</h3><p>${text}</p></div>`;
}
function getPlayerById(id) {
  return state.players.find(p => p.id === id) || PLAYERS.find(p => p.id === id);
}
function confirmMatch(id) {
  const m = state.matches.find(x => x.player.id === id);
  if (m) { m.status = 'confirmed'; renderMatches(); showToast('✅ ¡Partido confirmado!'); }
}
function cancelMatch(id) {
  state.matches = state.matches.filter(x => x.player.id !== id);
  renderMatches(); showToast('Partido cancelado');
}
function updateMatchBadge() {
  const n = state.matches.filter(m => m.status === 'pending').length;
  const b = document.getElementById('nav-badge');
  b.textContent = n;
  b.classList.toggle('hidden', n === 0);
}
function switchTab(btn, tab) {
  document.querySelectorAll('.tab-bar .tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

/* ════════════════════════════════════════
   CHAT
   ════════════════════════════════════════ */
function openChat(player, isGroup) {
  if (!player) return;
  state.activeChat        = player;
  state.activeChatIsGroup = !!isGroup;

  const singleEl = document.getElementById('chat-peer-single');
  const groupEl  = document.getElementById('chat-peer-group');

  if (isGroup) {
    singleEl.classList.add('hidden');
    groupEl.classList.remove('hidden');
    document.getElementById('chat-group-name').textContent = 'Partido · ' + player.party.max + ' jugadores';
    const avsEl = document.getElementById('group-avs');
    avsEl.innerHTML = player.party.members.map(m =>
      `<img src="${m.photo}" class="group-av-sm" alt="${m.name}">`
    ).join('');
  } else {
    singleEl.classList.remove('hidden');
    groupEl.classList.add('hidden');
    document.getElementById('chat-peer-name').textContent = player.name;
    document.getElementById('chat-peer-avatar').src       = player.photo;
  }

  if (!state.messages[player.id]) state.messages[player.id] = [];
  renderChatMessages(player.id);
  document.getElementById('chat-modal').classList.remove('hidden');
  setTimeout(() => {
    const msgs = document.getElementById('chat-messages');
    msgs.scrollTop = msgs.scrollHeight;
    document.getElementById('chat-input').focus();
  }, 100);
}

function closeChat() {
  document.getElementById('chat-modal').classList.add('hidden');
  closeScheduler();
  state.activeChat = null;
}

function renderChatMessages(pid) {
  const msgs   = state.messages[pid] || [];
  const player = state.activeChat;
  const el     = document.getElementById('chat-messages');

  if (!msgs.length) {
    const replies = state.activeChatIsGroup ? player.groupReplies : player.autoReplies;
    const first = replies[0] || '¡Hola! ¿Cuándo quedamos?';
    const initMsg = { from: 'them', text: first, time: currentTime() };
    state.messages[pid] = [initMsg];
    state.autoReplyIndex[pid] = 1;
    el.innerHTML = `<div class="date-separator">Hoy</div>` + messageBubbleHTML(initMsg, player);
    return;
  }
  el.innerHTML = `<div class="date-separator">Hoy</div>` + msgs.map(m => messageBubbleHTML(m, player)).join('');
}

function messageBubbleHTML(msg, player) {
  if (msg.type === 'proposal') {
    return `
      <div class="msg ${msg.from === 'me' ? 'mine' : 'theirs'}">
        ${msg.from !== 'me' ? `<img class="msg-av" src="${player.photo}" alt="">` : ''}
        <div>
          <div class="proposal-bubble">
            <div class="proposal-title"><i class="fas fa-calendar-check"></i> Propuesta de partido</div>
            <div class="proposal-row"><i class="fas fa-calendar"></i>${msg.date}</div>
            <div class="proposal-row"><i class="fas fa-clock"></i>${msg.time}</div>
            <div class="proposal-row"><i class="fas fa-location-dot"></i>${msg.court}</div>
            ${msg.from === 'them'
              ? `<div class="proposal-btns"><button class="btn-sm ghost" onclick="rejectProposal(this)">Rechazar</button><button class="btn-sm green" onclick="acceptProposal(this,'${msg.date}','${msg.time}','${msg.court}')"><i class="fas fa-check"></i> Aceptar</button></div>`
              : '<div style="font-size:11px;color:var(--text3);margin-top:6px">Enviado · esperando confirmación</div>'
            }
          </div>
          <div class="msg-time">${msg.time}</div>
        </div>
      </div>`;
  }
  return `
    <div class="msg ${msg.from === 'me' ? 'mine' : 'theirs'}">
      ${msg.from !== 'me' ? `<img class="msg-av" src="${player.photo}" alt="">` : ''}
      <div>
        <div class="msg-bubble">${escapeHTML(msg.text)}</div>
        <div class="msg-time">${msg.time}</div>
      </div>
    </div>`;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text || !state.activeChat) return;
  input.value = '';
  const pid = state.activeChat.id;
  if (!state.messages[pid]) state.messages[pid] = [];
  const msg = { from: 'me', text, time: currentTime() };
  state.messages[pid].push(msg);
  appendMessage(msg);
  scheduleAutoReply(pid);
}

function chatKeydown(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }

function appendMessage(msg) {
  const el  = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.innerHTML = messageBubbleHTML(msg, state.activeChat);
  el.appendChild(div.firstElementChild);
  el.scrollTop = el.scrollHeight;
}

function scheduleAutoReply(pid) {
  const player  = state.activeChat;
  if (!player) return;
  const replies = state.activeChatIsGroup ? player.groupReplies : player.autoReplies;
  const idx     = state.autoReplyIndex[pid] || 0;
  if (idx >= replies.length) return;
  setTimeout(() => {
    if (state.activeChat?.id !== pid) return;
    const reply = { from: 'them', text: replies[idx], time: currentTime() };
    state.messages[pid].push(reply);
    state.autoReplyIndex[pid] = idx + 1;
    appendMessage(reply);
  }, 1000 + Math.random() * 800);
}

function openScheduler()  { state.schedulerOpen = true;  document.getElementById('scheduler').classList.remove('hidden'); }
function closeScheduler() { state.schedulerOpen = false; document.getElementById('scheduler').classList.add('hidden'); }

function sendProposal() {
  const date  = document.getElementById('sched-date').value;
  const time  = document.getElementById('sched-time').value;
  const court = document.getElementById('sched-court').value;
  const pid   = state.activeChat.id;
  if (!state.messages[pid]) state.messages[pid] = [];
  const msg = { from: 'me', type: 'proposal', date, time, court, time: currentTime() };
  state.messages[pid].push(msg);
  appendMessage(msg);
  closeScheduler();
  const match = state.matches.find(m => m.player.id === pid);
  if (match) { match.scheduledDate = date; match.scheduledTime = time; match.scheduledCourt = court; }
  setTimeout(() => {
    if (state.activeChat?.id !== pid) return;
    const accept = { from: 'them', text: '¡Perfecto! Acepto la propuesta, nos vemos ahí 🎾💪', time: currentTime() };
    state.messages[pid].push(accept);
    appendMessage(accept);
    if (match) { match.status = 'confirmed'; updateMatchBadge(); }
    showToast('✅ ¡' + state.activeChat.name.split(' ')[0] + ' aceptó el partido!');
  }, 1800);
}

function acceptProposal(btn, date, time, court) {
  const pid = state.activeChat?.id; if (!pid) return;
  btn.closest('.proposal-btns').outerHTML = '<div style="font-size:12px;color:var(--green-d);margin-top:6px;font-weight:600">✓ Aceptado</div>';
  const match = state.matches.find(m => m.player.id === pid);
  if (match) { match.scheduledDate = date; match.scheduledTime = time; match.scheduledCourt = court; match.status = 'confirmed'; updateMatchBadge(); }
  const reply = { from: 'me', text: '¡Perfecto, acepto! Nos vemos 🎾', time: currentTime() };
  state.messages[pid].push(reply);
  appendMessage(reply);
  showToast('✅ ¡Partido confirmado!');
}
function rejectProposal(btn) { btn.closest('.proposal-btns').remove(); showToast('Propuesta rechazada'); }

/* ════════════════════════════════════════
   FILTERS / NOTIFICATIONS
   ════════════════════════════════════════ */
function showFilters()         { document.getElementById('filter-modal').classList.remove('hidden'); }
function closeFilters()        { document.getElementById('filter-modal').classList.add('hidden'); }
function filterOverlayClick(e) { if (e.target === e.currentTarget) closeFilters(); }
function resetFilters()        { document.querySelectorAll('#filter-modal input[type=checkbox]').forEach(cb => cb.checked = true); document.getElementById('dist-slider').value = 10; document.getElementById('dist-val').textContent = 10; }
function applyFilters()        { closeFilters(); showToast('Filtros aplicados'); state.playerIndex = 0; state.filteredPlayers = null; buildCards(); }
function showNotifications()   { document.getElementById('notif-badge').classList.remove('show'); showToast('🔔 2 nuevos matches · 1 propuesta de partido'); }
function toggleInfo()          { if (state.activeChat) showToast(state.activeChat.name + ' · ' + state.activeChat.levelLabel + ' · ' + state.activeChat.category + ' Cat.'); }

/* ════════════════════════════════════════
   UTILS
   ════════════════════════════════════════ */
function currentTime() {
  const d = new Date();
  return d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
}
function escapeHTML(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

let _toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

window.PLAYERS    = PLAYERS;
window.getPlayerById = getPlayerById;
