'use strict';

/* ════ КОНСТАНТЫ ════ */
const GOAL_LABEL = {mass:'Набор массы',endurance:'Выносливость',loss:'Похудение',recovery:'Восстановление'};
const GOAL_ICON  = {mass:'💪',endurance:'🏃',loss:'🔥',recovery:'🌙'};
const GOAL_CLASS = {mass:'mass',endurance:'endurance',loss:'loss',recovery:'recovery'};
const BADGE_CLS  = {mass:'badge-mass',endurance:'badge-endurance',loss:'badge-loss',recovery:'badge-recovery'};
const NEON       = {mass:'var(--neon-green)',endurance:'var(--neon-blue)',loss:'var(--neon-orange)',recovery:'var(--neon-purple)'};
const AVATARS    = ['#39FF8F','#00D4FF','#BF5FFF','#FF6B35','#FFD700','#FF6B9D','#00FFD1','#FF4466'];
const EMOJIS     = ['💪','🔥','⚡','🌙','🏃','🦁','🐉','🧬'];

/* ════ БАЗА ДОБАВОК ════ */
const SUPPS_DB = {
  mass:{
    beginner:[
      {name:'Сывороточный протеин',dose:'30г',time:'После тренировки',icon:'🥛',why:'Быстрый белок для роста мышц'},
      {name:'Креатин моногидрат',dose:'5г',time:'Ежедневно',icon:'⚡',why:'Увеличивает силу и объём'},
      {name:'Мультивитамины',dose:'1 табл.',time:'Утром с едой',icon:'💊',why:'Базовая поддержка'}
    ],
    intermediate:[
      {name:'Сывороточный протеин',dose:'40г',time:'После тренировки',icon:'🥛',why:'Быстрый белок'},
      {name:'Креатин моногидрат',dose:'5г',time:'Ежедневно',icon:'⚡',why:'Сила и объём'},
      {name:'BCAA 2:1:1',dose:'10г',time:'Во время тренировки',icon:'🔗',why:'Защита мышц'},
      {name:'Казеин',dose:'30г',time:'Перед сном',icon:'🌙',why:'Ночной белок'},
      {name:'Омега-3',dose:'2г',time:'С едой',icon:'🐟',why:'Суставы и воспаление'}
    ],
    advanced:[
      {name:'Изолят протеина',dose:'40г',time:'После тренировки',icon:'🥛',why:'Чистый белок'},
      {name:'Креатин',dose:'5г',time:'Ежедневно',icon:'⚡',why:'Сила, объём, восстановление'},
      {name:'BCAA',dose:'15г',time:'До и после',icon:'🔗',why:'Анаболический сигнал'},
      {name:'Казеин',dose:'40г',time:'Перед сном',icon:'🌙',why:'Ночной анаболизм'},
      {name:'Омега-3',dose:'3г',time:'С едой',icon:'🐟',why:'Гормональный фон'},
      {name:'ZMA',dose:'1 порц.',time:'На ночь',icon:'😴',why:'Тестостерон и сон'}
    ]
  },
  endurance:{
    beginner:[
      {name:'Электролиты',dose:'1 порц.',time:'Во время нагрузки',icon:'💧',why:'Восполнение потерь'},
      {name:'Магний',dose:'300мг',time:'Вечером',icon:'🪨',why:'Судороги и сон'},
      {name:'Витамин C',dose:'500мг',time:'Утром',icon:'🍋',why:'Иммунитет'}
    ],
    intermediate:[
      {name:'Электролиты',dose:'2 порц.',time:'До и во время',icon:'💧',why:'Гидратация'},
      {name:'Бета-аланин',dose:'3.2г',time:'За 30 мин до',icon:'🔋',why:'Снижает усталость'},
      {name:'Кофеин',dose:'200мг',time:'За 45 мин до',icon:'☕',why:'Выносливость'},
      {name:'Омега-3',dose:'2г',time:'С едой',icon:'🐟',why:'Кардио-защита'},
      {name:'Железо',dose:'18мг',time:'Утром натощак',icon:'🩸',why:'Транспорт кислорода'}
    ],
    advanced:[
      {name:'Электролиты',dose:'3 порц.',time:'До/во время/после',icon:'💧',why:'Профи-гидратация'},
      {name:'Бета-аланин',dose:'4.8г',time:'За 30 мин',icon:'🔋',why:'Буфер молочной кислоты'},
      {name:'Кофеин',dose:'300мг',time:'За 45 мин',icon:'☕',why:'Максимум производительности'},
      {name:'Цитруллин малат',dose:'8г',time:'За 45 мин',icon:'🍉',why:'Помпа и выносливость'},
      {name:'Коэнзим Q10',dose:'200мг',time:'С едой',icon:'⚡',why:'Митохондриальная энергия'},
      {name:'Омега-3',dose:'3г',time:'С едой',icon:'🐟',why:'Системное воспаление'}
    ]
  },
  loss:{
    beginner:[
      {name:'L-Карнитин',dose:'1500мг',time:'До тренировки',icon:'🔥',why:'Транспорт жиров'},
      {name:'Протеин',dose:'25г',time:'После тренировки',icon:'🥛',why:'Сохранение мышц'},
      {name:'Витамин D',dose:'2000МЕ',time:'Утром',icon:'☀️',why:'Метаболизм'}
    ],
    intermediate:[
      {name:'L-Карнитин тартрат',dose:'2000мг',time:'До тренировки',icon:'🔥',why:'Жиросжигание'},
      {name:'Изолят протеина',dose:'30г',time:'После тренировки',icon:'🥛',why:'Минимум калорий'},
      {name:'CLA',dose:'3г',time:'С едой',icon:'💧',why:'Состав тела'},
      {name:'Зелёный чай',dose:'400мг',time:'Утром',icon:'🍵',why:'Метаболизм'},
      {name:'Хром',dose:'200мкг',time:'С едой',icon:'⚖️',why:'Тяга к сладкому'}
    ],
    advanced:[
      {name:'L-Карнитин',dose:'3000мг',time:'До нагрузки и утром',icon:'🔥',why:'Максимальное жиросжигание'},
      {name:'Изолят протеина',dose:'40г',time:'После и между едой',icon:'🥛',why:'Сохранение мышц'},
      {name:'CLA',dose:'3.6г',time:'С каждым приёмом',icon:'💧',why:'Ремоделирование тела'},
      {name:'Йохимбин',dose:'5мг',time:'Натощак',icon:'⚡',why:'Упрямые жировые зоны'},
      {name:'Омега-3',dose:'3г',time:'С едой',icon:'🐟',why:'Метаболизм'},
      {name:'Спирулина',dose:'5г',time:'Утром',icon:'🌿',why:'Питательная плотность'}
    ]
  },
  recovery:{
    beginner:[
      {name:'Магний глицинат',dose:'300мг',time:'Перед сном',icon:'😴',why:'Сон и расслабление'},
      {name:'Витамин C',dose:'500мг',time:'После тренировки',icon:'🍋',why:'Антиоксидант'},
      {name:'Коллаген',dose:'10г',time:'Утром',icon:'🦴',why:'Связки и суставы'}
    ],
    intermediate:[
      {name:'Магний глицинат',dose:'400мг',time:'Перед сном',icon:'😴',why:'Глубокий сон'},
      {name:'Коллаген + Вит.C',dose:'15г+200мг',time:'Утром',icon:'🦴',why:'Регенерация тканей'},
      {name:'Куркумин',dose:'500мг',time:'С едой',icon:'🌿',why:'Воспаление'},
      {name:'Глютамин',dose:'10г',time:'После тренировки',icon:'💊',why:'ЖКТ и мышцы'},
      {name:'Омега-3',dose:'2г',time:'С едой',icon:'🐟',why:'Системное воспаление'}
    ],
    advanced:[
      {name:'Магний L-треонат',dose:'2000мг',time:'Перед сном',icon:'😴',why:'Нейронный магний'},
      {name:'Коллаген II типа',dose:'40мг',time:'Натощак',icon:'🦴',why:'Суставной хрящ'},
      {name:'Куркумин+пиперин',dose:'1000мг',time:'С едой',icon:'🌿',why:'Максимальная биодоступность'},
      {name:'Глютамин',dose:'15г',time:'До и после',icon:'💊',why:'Кишечник и иммунитет'},
      {name:'Ашваганда KSM-66',dose:'600мг',time:'Вечером',icon:'🌙',why:'Кортизол и стресс'},
      {name:'Омега-3',dose:'3г',time:'С едой',icon:'🐟',why:'Резольвины'}
    ]
  }
};

/* ════ ДЕМО-ПОЛЬЗОВАТЕЛИ ════ */
const DEMO_USERS = [
  {id:'u1',name:'IronMike',handle:'ironmike',avatar:0,bio:'Натуральный атлет, 5 лет в зале'},
  {id:'u2',name:'RunnerPro',handle:'runnerpro',avatar:1,bio:'Марафонец, полуайронмен'},
  {id:'u3',name:'Leanster',handle:'leanster',avatar:2,bio:'Пляжный сезон круглый год'},
  {id:'u4',name:'SleepGains',handle:'sleepgains',avatar:3,bio:'Восстановление — ключ к росту'},
  {id:'u5',name:'NaturalBeast',handle:'naturalbeast',avatar:4,bio:'Только базовые добавки'},
  {id:'u6',name:'FlexDoc',handle:'flexdoc',avatar:5,bio:'Физиотерапевт и атлет'},
];

/* ════ ДЕМО-СТЕКИ ════ */
const DEFAULT_STACKS = [
  {id:'s1',name:'Утренний взрыв',goal:'mass',authorId:'u1',likes:142,createdAt:Date.now()-86400000*2,supps:[
    {name:'Изолят протеина',dose:'40г',time:'До тренировки',icon:'🥛',why:'Быстрый белок'},
    {name:'Креатин',dose:'5г',time:'Ежедневно',icon:'⚡',why:'Сила и объём'},
    {name:'Кофеин 200мг',dose:'1 табл.',time:'За 45 мин',icon:'☕',why:'Концентрация'},
    {name:'BCAA',dose:'10г',time:'Во время',icon:'🔗',why:'Защита мышц'},
  ],comments:[
    {userId:'u2',text:'Отличный стек! Сам юзаю похожее уже год',time:Date.now()-3600000*5},
    {userId:'u3',text:'Кофеин утром не мешает засыпать?',time:Date.now()-3600000*2},
  ]},
  {id:'s2',name:'Ночное восстановление',goal:'recovery',authorId:'u4',likes:98,createdAt:Date.now()-86400000*3,supps:[
    {name:'Казеин',dose:'40г',time:'За 30 мин до сна',icon:'🌙',why:'Ночной белок'},
    {name:'Магний глицинат',dose:'400мг',time:'Перед сном',icon:'😴',why:'Качество сна'},
    {name:'ZMA',dose:'1 порц.',time:'Натощак',icon:'🪨',why:'Тестостерон'},
    {name:'Ашваганда',dose:'600мг',time:'Вечером',icon:'🌿',why:'Кортизол'},
  ],comments:[
    {userId:'u5',text:'С ашвагандой сон стал заметно лучше',time:Date.now()-3600000*8},
  ]},
  {id:'s3',name:'Марафонский',goal:'endurance',authorId:'u2',likes:77,createdAt:Date.now()-86400000*1,supps:[
    {name:'Электролиты',dose:'2 порц.',time:'Во время нагрузки',icon:'💧',why:'Гидратация'},
    {name:'Бета-аланин',dose:'3.2г',time:'За 30 мин',icon:'🔋',why:'Выносливость'},
    {name:'Кофеин',dose:'200мг',time:'За 45 мин',icon:'☕',why:'Производительность'},
    {name:'Омега-3',dose:'2г',time:'С едой',icon:'🐟',why:'Воспаление'},
  ],comments:[]},
  {id:'s4',name:'Жиросжигатель X',goal:'loss',authorId:'u3',likes:115,createdAt:Date.now()-86400000*4,supps:[
    {name:'L-Карнитин',dose:'2000мг',time:'До тренировки',icon:'🔥',why:'Жиросжигание'},
    {name:'Изолят протеина',dose:'30г',time:'После',icon:'🥛',why:'Сохранение мышц'},
    {name:'CLA',dose:'3г',time:'С едой',icon:'💧',why:'Состав тела'},
    {name:'Зелёный чай',dose:'400мг',time:'Утром',icon:'🍵',why:'Метаболизм'},
  ],comments:[
    {userId:'u1',text:'CLA реально работает, проверено на себе',time:Date.now()-3600000*12},
    {userId:'u6',text:'Минус 4кг за месяц с этим стеком',time:Date.now()-3600000*6},
  ]},
  {id:'s5',name:'Базовый масс',goal:'mass',authorId:'u5',likes:203,createdAt:Date.now()-86400000*7,supps:[
    {name:'Сывороточный протеин',dose:'30г',time:'После тренировки',icon:'🥛',why:'Белок'},
    {name:'Креатин',dose:'5г',time:'Ежедневно',icon:'⚡',why:'Сила'},
    {name:'Мультивитамины',dose:'1 табл.',time:'Утром',icon:'💊',why:'Основа'},
    {name:'Омега-3',dose:'2г',time:'С едой',icon:'🐟',why:'Здоровье'},
  ],comments:[
    {userId:'u4',text:'Классика жанра, всё проверено временем',time:Date.now()-86400000},
  ]},
  {id:'s6',name:'Суставной протокол',goal:'recovery',authorId:'u6',likes:56,createdAt:Date.now()-86400000*5,supps:[
    {name:'Коллаген + Вит.C',dose:'15г+200мг',time:'Утром',icon:'🦴',why:'Регенерация'},
    {name:'Куркумин',dose:'500мг',time:'С едой',icon:'🌿',why:'Воспаление'},
    {name:'Омега-3',dose:'3г',time:'С едой',icon:'🐟',why:'Суставы'},
    {name:'Хондроитин+глюкозамин',dose:'1500/1200мг',time:'С едой',icon:'🦵',why:'Хрящ'},
  ],comments:[]},
];

/* ════ STORE ════ */
const Store = {
  key:'stackfit_v3',
  d:null,
  load(){
    try{this.d=JSON.parse(localStorage.getItem(this.key))||{};}catch(e){this.d={};}
    this.d.myStacks   ||= [];
    this.d.likes      ||= [];
    this.d.following  ||= [];
    this.d.comments   ||= {};
    this.d.profile    ||= null;
  },
  save(){try{localStorage.setItem(this.key,JSON.stringify(this.d));}catch(e){}}
};

/* ════ APP ════ */
const App = {
  currentView:'feed',
  filter:'all', search:'',
  wiz:{step:1,goal:null,level:null},
  formSupps:[],
  activeStack:null,
  selAvatarIdx:0,

  init(){
    Store.load();
    this.renderAvatarGrid();
    this.bindUI();
    this.show('feed');
    this.updateNavProfile();
    this.updateBadge();
  },

  /* ── VIEWS ── */
  show(view){
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById('view-'+view).classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l=>l.classList.toggle('active',l.dataset.view===view));
    this.currentView = view;
    this.closeNav();
    const renders = {
      feed:()=>{this.renderFeed();this.renderSidebar();this.renderStats();},
      catalog:()=>this.renderCards(),
      mystacks:()=>this.renderMyStacks(),
      profile:()=>this.renderProfile(),
      constructor:()=>{}
    };
    (renders[view]||(() => {}))();
  },

  allStacks(){return [...DEFAULT_STACKS,...Store.d.myStacks];},

  getUser(id){return DEMO_USERS.find(u=>u.id===id)||{id:'me',name:Store.d.profile?.name||'Я',handle:Store.d.profile?.handle||'me',avatar:Store.d.profile?.avatarIdx??0,bio:''};},

  avatarEl(user,size=28){
    const c=AVATARS[user.avatar%AVATARS.length];
    const e=EMOJIS[user.avatar%EMOJIS.length];
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${c}22;color:${c};border:${size>40?'2px':'1.5px'} solid ${c}44;display:flex;align-items:center;justify-content:center;font-size:${size>40?Math.round(size*.35):11}px;font-weight:800;flex-shrink:0">${size>40?e:user.name[0].toUpperCase()}</div>`;
  },

  meUser(){
    const p=Store.d.profile;
    return {id:'me',name:p?.name||'Я',handle:p?.handle||'me',avatar:p?.avatarIdx??0,bio:p?.bio||''};
  },

  /* ── FEED ── */
  renderFeed(){
    const feed=document.getElementById('feedList');
    const events=[];
    this.allStacks().forEach(s=>{
      const u=this.getUser(s.authorId||'me');
      events.push({type:'add',stack:s,user:u,time:s.createdAt||Date.now()-Math.random()*86400000*7});
      if(s.likes>100) events.push({type:'hot',stack:s,user:u,time:s.createdAt+3600000});
    });
    events.sort((a,b)=>b.time-a.time);
    feed.innerHTML=events.slice(0,12).map(ev=>{
      const liked=Store.d.likes.includes(ev.stack.id);
      const comments=this.getComments(ev.stack.id);
      return `<div class="feed-item">
        ${this.avatarEl(ev.user,38)}
        <div class="feed-body">
          <div class="feed-meta" style="display:flex;gap:8px;align-items:center">
            <b>${esc(ev.user.name)}</b>
            <span>${ev.type==='add'?'добавил стек':'🔥 популярный стек'}</span>
            <span style="margin-left:auto;font-size:11px;color:var(--text-dim)">${timeAgo(ev.time)}</span>
          </div>
          <div class="feed-stack-name" onclick="App.openDetail('${ev.stack.id}')">${esc(ev.stack.name)}</div>
          <div class="feed-tags">${ev.stack.supps.slice(0,3).map(p=>`<span class="feed-tag">${p.icon} ${esc(p.name)}</span>`).join('')}</div>
          <div class="feed-action">
            <button class="feed-btn ${liked?'liked':''}" onclick="App.toggleLike('${ev.stack.id}',this)"><i class="fa-${liked?'solid':'regular'} fa-heart"></i>${ev.stack.likes}</button>
            <button class="feed-btn" onclick="App.openDetail('${ev.stack.id}')"><i class="fa-regular fa-comment"></i>${comments.length}</button>
            <button class="feed-btn" onclick="App.shareStack('${ev.stack.id}')"><i class="fa-solid fa-share-nodes"></i>Поделиться</button>
          </div>
        </div>
      </div>`;
    }).join('');
  },

  renderSidebar(){
    // who to follow
    const wtf=document.getElementById('whoToFollow');
    const toShow=DEMO_USERS.filter(u=>!Store.d.following.includes(u.id)).slice(0,4);
    wtf.innerHTML=toShow.map(u=>`
      <div class="follow-user">
        ${this.avatarEl(u,34)}
        <div class="follow-user-info">
          <div class="follow-user-name">${esc(u.name)}</div>
          <div class="follow-user-sub">${esc(u.bio)}</div>
        </div>
        <button class="follow-btn" onclick="App.toggleFollow('${u.id}',this)">${Store.d.following.includes(u.id)?'Отписаться':'Следить'}</button>
      </div>`).join('') || '<div style="font-size:13px;color:var(--text-dim);padding:8px">Ты уже следишь за всеми 🎉</div>';

    // top stacks
    const top=document.getElementById('topStacks');
    const sorted=[...this.allStacks()].sort((a,b)=>b.likes-a.likes).slice(0,4);
    top.innerHTML=sorted.map((s,i)=>`
      <div style="display:flex;align-items:center;gap:10px;padding:8px 0;${i<sorted.length-1?'border-bottom:1px solid var(--border)':''};cursor:pointer" onclick="App.openDetail('${s.id}')">
        <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-dim);min-width:16px">${i+1}</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</div>
          <div style="font-size:11px;color:var(--text-muted)">${GOAL_ICON[s.goal]} ${GOAL_LABEL[s.goal]}</div>
        </div>
        <div style="font-size:12px;color:var(--neon-orange);font-weight:700;display:flex;align-items:center;gap:3px"><i class="fa-solid fa-heart" style="font-size:10px"></i>${s.likes}</div>
      </div>`).join('');
  },

  renderStats(){
    const all=this.allStacks();
    const n=g=>all.filter(s=>s.goal===g).length;
    document.getElementById('statMass').textContent=n('mass');
    document.getElementById('statEnd').textContent=n('endurance');
    document.getElementById('statLoss').textContent=n('loss');
    document.getElementById('statRec').textContent=n('recovery');
    document.getElementById('navStackCount').textContent=all.length;
    document.getElementById('navUserCount').textContent=847+Store.d.myStacks.length;
  },

  /* ── CATALOG ── */
  renderCards(){
    const grid=document.getElementById('cardsGrid');
    let list=[...this.allStacks()];
    if(this.filter!=='all') list=list.filter(s=>s.goal===this.filter);
    if(this.search){const q=this.search.toLowerCase();list=list.filter(s=>s.name.toLowerCase().includes(q)||s.supps.some(p=>p.name.toLowerCase().includes(q)));}
    list.sort((a,b)=>b.likes-a.likes);
    if(!list.length){grid.innerHTML=`<div class="empty-state"><i class="fa-solid fa-layer-group"></i><b>Ничего не найдено</b>Попробуй другой фильтр</div>`;return;}
    grid.innerHTML='';
    list.forEach((s,i)=>{
      const u=this.getUser(s.authorId||'me');
      const liked=Store.d.likes.includes(s.id);
      const card=document.createElement('article');
      card.className=`scard ${GOAL_CLASS[s.goal]}`;
      card.style.animation=`fadeUp .4s ${Math.min(i*.05,.3)}s var(--ease) backwards`;
      card.innerHTML=`<div class="scard-bar"></div>
        <div class="scard-head"><div class="scard-name">${esc(s.name)}</div><span class="goal-badge ${BADGE_CLS[s.goal]}">${GOAL_ICON[s.goal]} ${GOAL_LABEL[s.goal]}</span></div>
        <div class="scard-supps">${s.supps.map(p=>`<span class="supp-tag">${p.icon} ${esc(p.name)}</span>`).join('')}</div>
        <div class="scard-foot">
          <div class="scard-author" onclick="event.stopPropagation()">
            ${this.avatarEl(u,24)}
            <span class="scard-author-name">@${esc(u.handle||u.name)}</span>
          </div>
          <button class="like-btn ${liked?'liked':''}" data-id="${s.id}"><i class="fa-${liked?'solid':'regular'} fa-heart"></i>${s.likes}</button>
        </div>`;
      card.querySelector('.like-btn').addEventListener('click',e=>{e.stopPropagation();this.toggleLike(s.id,e.currentTarget);});
      card.addEventListener('click',()=>this.openDetail(s.id));
      grid.appendChild(card);
    });
  },

  /* ── MY STACKS ── */
  renderMyStacks(){
    const cont=document.getElementById('myStacksContent');
    if(!Store.d.myStacks.length){
      cont.innerHTML=`<div class="empty-state" style="border:2px dashed var(--border);border-radius:var(--r-lg)"><i class="fa-solid fa-star"></i><b>Стеков пока нет</b>Создай через конструктор или добавь вручную</div>`;
      return;
    }
    cont.innerHTML=`<div class="cards-grid">${Store.d.myStacks.map(s=>`
      <div class="my-stack-card ${GOAL_CLASS[s.goal]}" style="border-top:2px solid ${NEON[s.goal]}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px">
          <div style="font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:1px">${esc(s.name)}</div>
          <span class="goal-badge ${BADGE_CLS[s.goal]}">${GOAL_ICON[s.goal]}</span>
        </div>
        <div class="scard-supps" style="margin-bottom:10px">${s.supps.map(p=>`<span class="supp-tag">${p.icon} ${esc(p.name)}</span>`).join('')}</div>
        <div class="my-actions">
          <button class="btn btn-ghost btn-sm" onclick="App.openDetail('${s.id}')"><i class="fa-solid fa-eye"></i>Открыть</button>
          <button class="btn btn-ghost btn-sm" onclick="App.shareStack('${s.id}')"><i class="fa-solid fa-share-nodes"></i>Поделиться</button>
          <button class="btn btn-danger btn-sm" onclick="App.deleteStack('${s.id}')"><i class="fa-solid fa-trash"></i>Удалить</button>
        </div>
      </div>`).join('')}</div>`;
  },

  updateBadge(){
    const b=document.getElementById('myBadge');
    const n=Store.d.myStacks.length;
    b.style.display=n?'inline-flex':'none';
    b.textContent=n;
  },

  deleteStack(id){
    if(!confirm('Удалить стек?'))return;
    Store.d.myStacks=Store.d.myStacks.filter(s=>s.id!==id);
    Store.save();
    this.renderMyStacks();
    this.updateBadge();
    this.toast('Стек удалён','warn');
  },

  /* ── PROFILE ── */
  renderProfile(){
    const me=this.meUser();
    const myS=Store.d.myStacks;
    const totalLikes=myS.reduce((s,x)=>s+x.likes,0);
    const ph=document.getElementById('profileHeader');
    ph.innerHTML=`
      <div class="profile-top">
        ${this.avatarEl(me,80)}
        <div class="profile-info">
          <h2>${esc(me.name)}</h2>
          <div class="profile-handle">@${esc(me.handle)}</div>
          <div class="profile-bio">${esc(me.bio)||'Расскажи о себе в настройках профиля'}</div>
        </div>
      </div>
      <div class="profile-stats" style="margin-top:16px">
        <div class="pstat"><b>${myS.length}</b><span>стеков</span></div>
        <div class="pstat"><b>${totalLikes}</b><span>лайков</span></div>
        <div class="pstat"><b>${Store.d.following.length}</b><span>подписок</span></div>
        <div class="pstat"><b>${Store.d.likes.length}</b><span>понравилось</span></div>
      </div>
      <div class="profile-actions">
        <button class="btn btn-neon btn-sm" onclick="App.openModal('profileModal')"><i class="fa-solid fa-pen"></i>Редактировать</button>
        <button class="btn btn-outline btn-sm" onclick="App.show('mystacks')"><i class="fa-solid fa-star"></i>Мои стеки</button>
      </div>`;

    const grid=document.getElementById('profileStacksGrid');
    if(!myS.length){grid.innerHTML=`<div class="empty-state"><i class="fa-solid fa-layer-group"></i><b>Нет публикаций</b>Создай первый стек</div>`;return;}
    grid.innerHTML=myS.map(s=>`
      <article class="scard ${GOAL_CLASS[s.goal]}" onclick="App.openDetail('${s.id}')">
        <div class="scard-bar"></div>
        <div class="scard-head"><div class="scard-name">${esc(s.name)}</div><span class="goal-badge ${BADGE_CLS[s.goal]}">${GOAL_ICON[s.goal]}</span></div>
        <div class="scard-supps">${s.supps.map(p=>`<span class="supp-tag">${p.icon} ${esc(p.name)}</span>`).join('')}</div>
        <div class="scard-foot" style="border-top:1px solid var(--border);padding-top:8px;margin-top:4px">
          <span style="font-size:12px;color:var(--text-muted)">${timeAgo(s.createdAt||Date.now())}</span>
          <div style="display:flex;align-items:center;gap:4px;font-size:12px;color:var(--neon-orange);font-weight:700"><i class="fa-solid fa-heart" style="font-size:10px"></i>${s.likes}</div>
        </div>
      </article>`).join('');
  },

  /* ── DETAIL MODAL ── */
  openDetail(id){
    const s=this.allStacks().find(x=>x.id===id);if(!s)return;
    this.activeStack=id;
    const u=this.getUser(s.authorId||'me');
    const liked=Store.d.likes.includes(id);
    const following=Store.d.following.includes(s.authorId);
    document.getElementById('mName').textContent=s.name;
    document.getElementById('mSub').innerHTML=`${GOAL_ICON[s.goal]} ${GOAL_LABEL[s.goal]} &nbsp;·&nbsp; <b>@${esc(u.handle||u.name)}</b> &nbsp;·&nbsp; ${s.likes} лайков`;
    document.getElementById('mShareLink').textContent=`stackfit.ru/stack/${s.id}`;
    document.getElementById('mSupps').innerHTML=s.supps.map(p=>`
      <div class="detail-supp">
        <div class="detail-supp-icon">${p.icon}</div>
        <div style="flex:1">
          <div class="detail-supp-name">${esc(p.name)}</div>
          <div class="detail-supp-dose">${esc(p.dose)}</div>
          ${p.why?`<div class="detail-supp-why">${esc(p.why)}</div>`:''}
        </div>
        <div class="detail-supp-time">${esc(p.time)}</div>
      </div>`).join('');
    const lb=document.getElementById('mLikeBtn');
    lb.innerHTML=`<i class="fa-${liked?'solid':'regular'} fa-heart"></i>${liked?'Убрать лайк':'Лайкнуть'}`;
    lb.className=`btn btn-outline btn-sm${liked?' liked':''}`;
    lb.onclick=()=>{this.toggleLike(id);this.openDetail(id);};
    const fb=document.getElementById('mFollowBtn');
    if(s.authorId==='me'||!s.authorId){fb.style.display='none';}
    else{fb.style.display='';fb.innerHTML=`<i class="fa-solid fa-user-${following?'minus':'plus'}"></i>${following?'Отписаться':'Подписаться'}`;fb.onclick=()=>{this.toggleFollow(s.authorId);this.openDetail(id);};}
    this.renderComments(id);
    this.openModal('detailModal');
  },

  /* ── КОММЕНТАРИИ ── */
  getComments(stackId){
    const s=this.allStacks().find(x=>x.id===stackId);
    const base=(s&&s.comments)||[];
    const my=Store.d.comments[stackId]||[];
    return [...base,...my].sort((a,b)=>a.time-b.time);
  },

  renderComments(stackId){
    const comments=this.getComments(stackId);
    document.getElementById('commCount').textContent=`(${comments.length})`;
    const list=document.getElementById('commentsList');
    if(!comments.length){list.innerHTML=`<div class="no-comments">Будь первым — напиши комментарий</div>`;return;}
    list.innerHTML=comments.map(c=>{
      const u=this.getUser(c.userId||'me');
      return `<div class="comment">
        ${this.avatarEl(u,28)}
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-author">${esc(u.name)}</span>
            <span class="comment-time">${timeAgo(c.time)}</span>
          </div>
          <div class="comment-text">${esc(c.text)}</div>
        </div>
      </div>`;
    }).join('');
    list.scrollTop=list.scrollHeight;
  },

  addComment(){
    const inp=document.getElementById('commentInput');
    const text=inp.value.trim();if(!text)return;
    const stackId=this.activeStack;if(!stackId)return;
    (Store.d.comments[stackId]||=[]).push({userId:'me',text,time:Date.now()});
    Store.save();
    inp.value='';
    this.renderComments(stackId);
    // update feed counter if visible
    this.toast('Комментарий добавлен');
  },

  /* ── ЛАЙКИ / ПОДПИСКИ ── */
  toggleLike(id,btn){
    const s=this.allStacks().find(x=>x.id===id);if(!s)return;
    const i=Store.d.likes.indexOf(id);
    if(i>=0){Store.d.likes.splice(i,1);s.likes=Math.max(0,s.likes-1);this.toast('Лайк убран','warn');}
    else{Store.d.likes.push(id);s.likes++;this.toast('❤️ Лайк поставлен!');}
    Store.save();
    if(btn){btn.innerHTML=`<i class="fa-${Store.d.likes.includes(id)?'solid':'regular'} fa-heart"></i>${s.likes}`;btn.classList.toggle('liked',Store.d.likes.includes(id));}
    if(this.currentView==='catalog')this.renderCards();
    if(this.currentView==='feed')this.renderFeed();
  },

  toggleFollow(userId,btn){
    const i=Store.d.following.indexOf(userId);
    const u=this.getUser(userId);
    if(i>=0){Store.d.following.splice(i,1);this.toast(`Отписался от @${u.handle||u.name}`,'warn');}
    else{Store.d.following.push(userId);this.toast(`Подписался на @${u.handle||u.name}`);}
    Store.save();
    if(btn){btn.textContent=Store.d.following.includes(userId)?'Отписаться':'Следить';btn.classList.toggle('following',Store.d.following.includes(userId));}
    if(this.currentView==='feed')this.renderSidebar();
    if(this.currentView==='profile')this.renderProfile();
  },

  /* ── ПОДЕЛИТЬСЯ ── */
  shareStack(id){
    const s=this.allStacks().find(x=>x.id===id);if(!s)return;
    const url=`https://stackfit.ru/stack/${id}`;
    const text=`${GOAL_ICON[s.goal]} ${s.name} — стек на ${GOAL_LABEL[s.goal]}\n${s.supps.map(p=>`${p.icon} ${p.name} ${p.dose}`).join('\n')}\n\nStackFit`;
    if(navigator.share){navigator.share({title:s.name,text,url}).catch(()=>{});}
    else{navigator.clipboard?.writeText(url).then(()=>this.toast('Ссылка скопирована!')).catch(()=>this.toast('Не удалось скопировать','warn'));}
  },

  copyLink(){
    const id=this.activeStack;if(!id)return;
    const url=`https://stackfit.ru/stack/${id}`;
    navigator.clipboard?.writeText(url).then(()=>this.toast('Ссылка скопирована!')).catch(()=>this.toast('Ошибка','warn'));
  },

  copyStack(){
    const s=this.allStacks().find(x=>x.id===this.activeStack);if(!s)return;
    const text=`${s.name} (${GOAL_LABEL[s.goal]})\n\n`+s.supps.map(p=>`${p.icon} ${p.name} — ${p.dose} (${p.time})`).join('\n');
    navigator.clipboard?.writeText(text).then(()=>this.toast('Стек скопирован!')).catch(()=>this.toast('Ошибка','warn'));
  },

  /* ── КОНСТРУКТОР ── */
  selGoal(goal,btn){
    this.wiz.goal=goal;
    document.querySelectorAll('.goal-btn').forEach(b=>b.className='goal-btn');
    btn.classList.add(`sel-${goal}`);
    document.getElementById('step1Next').disabled=false;
  },
  selLevel(level,btn){
    this.wiz.level=level;
    document.querySelectorAll('.level-btn').forEach(b=>b.classList.remove('selected'));
    btn.classList.add('selected');
    document.getElementById('step2Next').disabled=false;
  },
  wNext(from){
    if(from===1&&!this.wiz.goal){this.toast('Выбери цель','warn');return;}
    if(from===2&&!this.wiz.level){this.toast('Выбери уровень','warn');return;}
    if(from===3)this.buildResult();
    const next=from+1;
    document.getElementById(`wp${from}`).classList.remove('active');
    document.getElementById(`wp${next}`).classList.add('active');
    for(let i=1;i<=4;i++){document.getElementById(`ws${i}`).classList.toggle('done',i<next);document.getElementById(`ws${i}`).classList.toggle('active',i===next);}
  },
  wBack(from){
    const prev=from-1;
    document.getElementById(`wp${from}`).classList.remove('active');
    document.getElementById(`wp${prev}`).classList.add('active');
    for(let i=1;i<=4;i++){document.getElementById(`ws${i}`).classList.toggle('done',i<prev);document.getElementById(`ws${i}`).classList.toggle('active',i===prev);}
  },
  buildResult(){
    const {goal,level}=this.wiz;
    let list=[...(SUPPS_DB[goal]?.[level]||SUPPS_DB[goal].beginner)];
    if(document.getElementById('prefNoCaf').checked)list=list.filter(s=>!/кофеин|йохимбин/i.test(s.name));
    if(document.getElementById('prefVegan').checked)list=list.filter(s=>!/казеин|коллаген|омега|zma/i.test(s.name));
    if(document.getElementById('prefMin').checked)list=list.slice(0,3);
    const lbl={beginner:'Новичок',intermediate:'Средний',advanced:'Продвинутый'};
    document.getElementById('resultCard').innerHTML=`
      <div class="result-title">${GOAL_ICON[goal]} ${GOAL_LABEL[goal]} · ${lbl[level]}</div>
      <div class="result-supps">${list.map(s=>`
        <div class="result-item">
          <div class="result-item-icon" style="background:${NEON[goal]}22">${s.icon}</div>
          <div><div class="result-item-name">${esc(s.name)}</div><div class="result-item-dose">${esc(s.dose)} · ${esc(s.time)}</div></div>
          <div class="result-item-why">${esc(s.why)}</div>
        </div>`).join('')}
      </div>`;
    this._built={goal,level,list};
  },
  saveResult(){
    if(!this._built){this.toast('Сначала соберите стек','warn');return;}
    const {goal,level,list}=this._built;
    const lbl={beginner:'Новичок',intermediate:'Средний',advanced:'Продвинутый'};
    const me=this.meUser();
    const s={id:'my_'+Date.now(),name:`${GOAL_LABEL[goal]} — ${lbl[level]}`,goal,authorId:'me',likes:0,createdAt:Date.now(),isOwn:true,supps:list.map(x=>({...x}))};
    Store.d.myStacks.push(s);Store.save();
    this.updateBadge();
    this.toast('Стек сохранён! 🎉');
    setTimeout(()=>this.show('mystacks'),400);
  },

  /* ── ДОБАВИТЬ СТЕК ── */
  addSuppToForm(){
    const inp=document.getElementById('asSupp');const v=inp.value.trim();if(!v)return;
    this.formSupps.push(v);inp.value='';
    document.getElementById('asSuppChips').innerHTML=this.formSupps.map((s,i)=>`<div class="supp-chip">${esc(s)}<button onclick="App.rmSupp(${i})"><i class="fa-solid fa-xmark"></i></button></div>`).join('');
  },
  rmSupp(i){this.formSupps.splice(i,1);this.addSuppToForm.call({formSupps:this.formSupps});document.getElementById('asSuppChips').innerHTML=this.formSupps.map((s,j)=>`<div class="supp-chip">${esc(s)}<button onclick="App.rmSupp(${j})"><i class="fa-solid fa-xmark"></i></button></div>`).join('');},
  addStack(){
    const name=document.getElementById('asName').value.trim();
    const goal=document.getElementById('asGoal').value;
    if(!name){this.toast('Введи название','warn');return;}
    if(this.formSupps.length<2){this.toast('Добавь хотя бы 2 добавки','warn');return;}
    const s={id:'my_'+Date.now(),name,goal,authorId:'me',likes:0,createdAt:Date.now(),isOwn:true,supps:this.formSupps.map(x=>({name:x,dose:'',time:'По инструкции',icon:'💊',why:''})),comments:[]};
    Store.d.myStacks.push(s);Store.save();
    this.formSupps=[];
    document.getElementById('asSuppChips').innerHTML='';
    ['asName'].forEach(id=>document.getElementById(id).value='');
    this.closeModal('addStackModal');
    this.updateBadge();
    this.renderStats();
    this.toast(`«${name}» опубликован! 🚀`);
    setTimeout(()=>this.show('mystacks'),400);
  },

  /* ── ПРОФИЛЬ SETUP ── */
  renderAvatarGrid(){
    const grid=document.getElementById('avatarGrid');if(!grid)return;
    grid.innerHTML=EMOJIS.map((e,i)=>`
      <div class="avatar-opt ${i===this.selAvatarIdx?'sel':''}" style="background:${AVATARS[i]}22;color:${AVATARS[i]};border-color:${i===this.selAvatarIdx?AVATARS[i]:'transparent'}" onclick="App.selAvatar(${i})">${e}</div>`).join('');
  },
  selAvatar(i){this.selAvatarIdx=i;this.renderAvatarGrid();},
  saveProfile(){
    const name=document.getElementById('pName').value.trim()||'Атлет';
    const handle=document.getElementById('pHandle').value.trim().replace('@','')||'athlete';
    const bio=document.getElementById('pBio').value.trim();
    Store.d.profile={name,handle,bio,avatarIdx:this.selAvatarIdx};
    Store.save();
    this.closeModal('profileModal');
    this.updateNavProfile();
    this.toast('Профиль сохранён!');
    if(this.currentView==='profile')this.renderProfile();
  },
  updateNavProfile(){
    const me=this.meUser();
    const c=AVATARS[me.avatar%AVATARS.length];
    const e=EMOJIS[me.avatar%EMOJIS.length];
    document.getElementById('navAvatar').innerHTML=e;
    document.getElementById('navAvatar').style.cssText=`background:${c}22;color:${c};border-color:${c};box-shadow:0 0 10px ${c}44`;
    document.getElementById('navName').textContent=me.name;
    document.getElementById('navHandle').textContent=`@${me.handle}`;
  },

  /* ── UI helpers ── */
  openModal(id){document.getElementById(id).classList.add('open');document.body.style.overflow='hidden';},
  closeModal(id){document.getElementById(id).classList.remove('open');document.body.style.overflow='';},
  closeNav(){document.getElementById('nav').classList.remove('open');document.getElementById('navScrim').classList.remove('show');},
  toast(msg,kind=''){
    const c=document.getElementById('toasts');
    const t=document.createElement('div');t.className='toast '+(kind||'');
    t.innerHTML=`<i class="fa-solid ${kind==='warn'?'fa-triangle-exclamation':'fa-circle-check'}"></i><span>${esc(msg)}</span>`;
    c.appendChild(t);
    setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity .4s';setTimeout(()=>t.remove(),400);},3200);
  },

  bindUI(){
    document.getElementById('searchInput').addEventListener('input',e=>{this.search=e.target.value;this.renderCards();});
    document.getElementById('filterChips').addEventListener('click',e=>{
      const chip=e.target.closest('.chip');if(!chip)return;
      document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active','blue','purple','orange'));
      chip.classList.add('active');
      const goal=chip.dataset.goal;
      if(goal==='endurance')chip.classList.add('blue');
      else if(goal==='recovery')chip.classList.add('purple');
      else if(goal==='loss')chip.classList.add('orange');
      this.filter=goal;this.renderCards();
    });
    document.querySelectorAll('.overlay').forEach(ov=>ov.addEventListener('click',e=>{if(e.target===ov)this.closeModal(ov.id);}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.overlay.open').forEach(m=>this.closeModal(m.id));});
    document.getElementById('asSupp').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();this.addSuppToForm();}});
    document.getElementById('commentInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();this.addComment();}});
    document.getElementById('navToggle').addEventListener('click',()=>{document.getElementById('nav').classList.toggle('open');document.getElementById('navScrim').classList.toggle('show');});
    document.getElementById('navScrim').addEventListener('click',()=>this.closeNav());
  }
};

function esc(s){return String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function timeAgo(ts){const s=Math.floor((Date.now()-ts)/1000);if(s<60)return 'только что';if(s<3600)return Math.floor(s/60)+' мин назад';if(s<86400)return Math.floor(s/3600)+' ч назад';return Math.floor(s/86400)+' дн назад';}

document.addEventListener('DOMContentLoaded',()=>App.init());