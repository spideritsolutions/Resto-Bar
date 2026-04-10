// ============================================================
//  FLUTTER & BUZZ — FULL APP
// ============================================================

const WA = '17752150245';

// ── THEME ─────────────────────────────────────────────────
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
let isDark = localStorage.getItem('fb-theme') === 'dark';

function applyTheme() {
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('fb-theme', isDark ? 'dark' : 'light');
}
themeBtn.addEventListener('click', () => { isDark = !isDark; applyTheme(); });
applyTheme();

// ── NAVBAR ─────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('sticky', window.scrollY > 60);
});
document.getElementById('hamBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('mobile-open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('mobile-open'));
});

// ── HERO IMAGE LOAD ────────────────────────────────────────
document.querySelector('.hero-bg img').addEventListener('load', () => {
  document.getElementById('heroBg').classList.add('loaded');
});

// ── SMOOTH SCROLL ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── SCROLL REVEAL ─────────────────────────────────────────
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); ro.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// ── RESERVATION DATE MIN ───────────────────────────────────
document.getElementById('rDate').min = new Date().toISOString().split('T')[0];
document.getElementById('rDate').value = new Date().toISOString().split('T')[0];

// ── MENU DATA ─────────────────────────────────────────────
const menuData = {
  espresso: {
    label: 'Espresso',
    items: [
      { name: 'Single Espresso', price: 3, desc: 'Pure, bold, perfectly pulled shot of Purity Coffee.', img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500&q=75' },
      { name: 'Double Espresso', price: 4, desc: 'Double the intensity. Double the richness.', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&q=75' },
      { name: 'Latte', price: 6, desc: 'Silky steamed milk with a double shot of espresso. Hot or iced.', img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=500&q=75' },
      { name: 'Cappuccino', price: 6, desc: 'Classic Italian — espresso crowned with velvety foam.', img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&q=75' },
      { name: 'Macchiato', price: 7, desc: 'Espresso stained with a touch of milk. Bold and complex.', img: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=500&q=75' },
      { name: 'Mocha', price: 7, desc: 'Espresso meets chocolate. Choose: Chocolate, White, or Tuxedo.', img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&q=75' },
    ]
  },
  specialty: {
    label: 'Specialty',
    items: [
      { name: 'Local Queen Bee', price: 10, desc: 'Espresso & local honey Americano topped with honey vanilla cold foam and ginger honey crystals.', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=75' },
      { name: 'Cocoon Anti-Inflammatory Latte', price: 8, desc: 'Espresso, almond milk, cardamom, nutmeg, cinnamon & real maple syrup.', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=75' },
      { name: "Jo's Loaded Protein Coffee", price: 10, desc: 'PB Fit protein whipped with real maple syrup, latte style. 16g protein!', img: 'https://images.unsplash.com/photo-1485808191679-5f86510bd652?w=500&q=75' },
      { name: 'Golden Milk Latte', price: 7, desc: 'Espresso, steamed milk, maple syrup, turmeric, cinnamon, ginger & black pepper.', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&q=75' },
      { name: 'Salty Cowgirl', price: 7, desc: 'Iced espresso with white mocha and salted caramel topped with cherry cold foam.', img: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=500&q=75' },
      { name: 'Bubbly Brew', price: 8, desc: 'Double shot iced espresso with vanilla, sparkling water & vanilla cold foam.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&q=75' },
    ]
  },
  breakfast: {
    label: 'Breakfast',
    items: [
      { name: 'The Canadian Cowboy', price: 16, desc: 'Fluffy eggs, Canadian bacon, gooey cheddar on a toasted cheddar cheese bagel.', img: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500&q=75' },
      { name: 'Bee Hive Waffle', price: 10, desc: 'Maple Belgian honeycomb waffle with butter, whip cream and honey or maple syrup.', img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500&q=75' },
      { name: 'Breakfast Boat Croissant', price: 10, desc: 'Flaky croissant with fluffy scrambled eggs, bacon crumbles & melty cheddar.', img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=500&q=75' },
      { name: 'Avocado Toast — The Basic', price: 12, desc: 'Avocado on warm toast topped with everything bagel seasoning.', img: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=500&q=75' },
      { name: 'The Avocado Affair', price: 16, desc: 'Avocado and scrambled parmesan eggs on warm toast topped with real bacon.', img: 'https://images.unsplash.com/photo-1603046891725-29b4c6b8ab7a?w=500&q=75' },
      { name: 'Build Your Own Scramble', price: 6, desc: '2 eggs your way — add proteins, veggies, and cheese as you like.', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=75' },
    ]
  },
  sandwiches: {
    label: 'Sandwiches',
    items: [
      { name: 'Italian Chopped Grinder', price: 18, desc: 'Chopped pepperoni, ham, salami, olives, pepperoncini, provolone in house grinder sauce on sourdough.', img: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=75' },
      { name: 'Caprese Melt Panini', price: 16, desc: 'Mozzarella, fresh basil, pesto, juicy tomatoes & balsamic glaze grilled on sourdough.', img: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=500&q=75' },
      { name: 'Three Bees Grilled Cheese', price: 14, desc: 'Parmesan crusted sourdough with creamy brie and sweet-tart blackberry balsamic filling.', img: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=500&q=75' },
      { name: 'Turkey Pesto Panini', price: 16, desc: 'Organic turkey, melty provolone, fresh basil pesto, spinach & sun-dried tomatoes.', img: 'https://images.unsplash.com/photo-1559564099-bf32b21c7b34?w=500&q=75' },
      { name: 'Swiss Croissant Royale', price: 14, desc: 'Ham, melty Swiss, garlic aioli and dill pickles on a fresh baked croissant roll.', img: 'https://images.unsplash.com/photo-1502014822147-1aedfb0676e0?w=500&q=75' },
      { name: 'BLT Chopped Sandwich', price: 16, desc: 'Romaine, real bacon crumbles, tomatoes & mayo on parmesan crusted sourdough.', img: 'https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=500&q=75' },
    ]
  },
  cocktails: {
    label: 'Cocktails',
    items: [
      { name: 'The Flutter Martini', price: 18, desc: 'Espresso shot, vodka and Evil Bean. Silky, bold, unforgettable.', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=75' },
      { name: 'Classic Mimosa', price: 12, desc: 'Fresh orange juice and prosecco. The timeless brunch staple.', img: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=500&q=75' },
      { name: 'Salted Caramel Martini', price: 18, desc: 'Espresso, vodka, Evil Bean with salted caramel cold foam on top.', img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=75' },
      { name: 'Creamsicle Mimosa', price: 12, desc: 'Orange juice & prosecco topped with vanilla cold foam. Dreamy.', img: 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?w=500&q=75' },
      { name: 'Bloody Mary', price: 18, desc: 'A house-made classic Bloody Mary — bold, spiced and satisfying.', img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&q=75' },
      { name: 'Mimosa Flight (3)', price: 25, desc: 'Choose any three of our signature mimosas. Perfect for brunch.', img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&q=75' },
    ]
  },
  salads: {
    label: 'Salads & Soup',
    items: [
      { name: "Caesar's Palace Salad", price: 14, desc: 'Romaine, parmesan shavings, homemade croutons and savory Caesar dressing. Full or half.', img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=75' },
      { name: 'Honeybee Harvest Salad', price: 12, desc: 'Mixed greens, red onion, cucumber, cherry tomatoes, olives with honey vinaigrette.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=75' },
      { name: 'Italian Grinder Salad', price: 16, desc: 'Romaine with chopped meats, olives, pepperoncini, provolone in house grinder sauce.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=75' },
      { name: 'Fire Roasted Tomato Bisque', price: 10, desc: 'Slow-roasted tomatoes, garlic, onions, carrots, celery & fresh herbs. Topped with parmesan.', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=75' },
    ]
  }
};

// ── GALLERY DATA ───────────────────────────────────────────
const galData = [
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/20251010_175136.jpg?resize=1536%2C1152&ssl=1', cat: 'coffee', label: 'Fresh Pour', sub: 'Specialty Coffee', cls: 'tall' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/IMG_1071.jpeg?resize=1536%2C1047&ssl=1', cat: 'food', label: 'Bee Hive Waffle', sub: 'Signature Dish', cls: 'wide' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/IMG_1062-2.jpeg?fit=4032%2C3024&ssl=1', cat: 'space', label: 'The Hive', sub: 'Our Cafe', cls: '' },
   { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/IMG_6030-2.jpg?fit=4032%2C3024&ssl=1', cat: 'space', label: 'The Hive', sub: 'Our Cafe', cls: 'wide' },
 { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80', cat: 'coffee', label: 'Latte Art', sub: 'Handcrafted', cls: '' },
  { src: 'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&q=80', cat: 'space', label: 'Morning Light', sub: 'Cozy Corner', cls: 'tall' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/Molly-Noah-Alley-Rose-Co-541_websize-3.jpg?fit=1600%2C1067&ssl=1', cat: 'events', label: 'Private Events', sub: 'Genoa Backyard', cls: 'wide' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/Molly-Noah-Alley-Rose-Co-363_websize-3.jpg?fit=1600%2C1121&ssl=1', cat: 'events', label: 'Private Events', sub: 'Genoa Backyard', cls: 'tall' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/Molly-Noah-Alley-Rose-Co-517_websize-3.jpg?fit=1600%2C1067&ssl=1', cat: 'events', label: 'Private Events', sub: 'Genoa Backyard', cls: '' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/12/Molly-Noah-Alley-Rose-Co-541_websize-3.jpg?fit=1600%2C1067&ssl=1', cat: 'events', label: 'Private Events', sub: 'Genoa Backyard', cls: 'tall' },
  { src: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800&q=80', cat: 'food', label: 'Avocado Toast', sub: 'Brunch Favourite', cls: '' },
  { src: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80', cat: 'food', label: 'Gourmet Grinder', sub: 'Lunch Special', cls: '' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/sweet-hive-rotated.jpg?w=922&ssl=1', cat: 'cocktails', label: 'Craft Cocktails', sub: 'Flutter Martini', cls: '' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/Purity-coffee-.jpg?w=893&ssl=1', cat: 'cocktails', label: 'Mimosa Bar', sub: 'Weekend Brunch', cls: '' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/Pastel-Minimalist-Summer-Photo-Collage-Instagram-Story-1-edited.png?w=1080&ssl=1', cat: 'coffee', label: 'Coffee Bar', sub: 'Our Workspace', cls: 'wide' },
  { src: 'https://i0.wp.com/flutterandbuzz.cafe/wp-content/uploads/2025/10/Tezza_2025_11_18_110541858-2.jpg?resize=1519%2C1536&ssl=1', cat: 'coffee', label: 'Golden Milk Latte', sub: 'Specialty Drink', cls: '' },
];

// ── SPECIALS DATA ──────────────────────────────────────────
const specialsData = [
  { tag: 'Chef\'s Special', name: 'The Canadian Cowboy', desc: 'Fluffy eggs, savory Canadian bacon and gooey melted cheddar nestled in a perfectly toasted cheddar cheese bagel. An irresistible start to your day!', price: '$16', img: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=600&q=80' },
  { tag: 'Signature Drink', name: 'Local Queen Bee', desc: 'Espresso and local honey made Americano style, topped with honey vanilla cold foam and ginger honey crystals. Our most-loved drink.', price: '$10', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80' },
  { tag: 'Weekend Special', name: 'Bee Hive Waffle', desc: 'A maple Belgian honeycomb waffle topped with butter, whip cream and honey or maple syrup. Add fresh fruit or bacon crumbles!', price: '$10', img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=80' },
];

// ── EVENTS DATA ────────────────────────────────────────────
const eventsData = [
  { day: '4', month: 'APR', title: 'Easter Eggstravaganza', sub: 'Tickets Available · Family Fun for All Ages', tag: 'Upcoming' },
  { day: '5', month: 'APR', title: 'Easter Sunday Special Brunch', sub: 'Special Menu · Open from 08:00 · All Welcome', tag: 'Holiday' },
  { day: '25', month: 'APR', title: 'Western Heritage Days', sub: 'Celebrating the Spirit of Genoa', tag: 'Community' },
  { day: '10', month: 'MAY', title: 'Mother\'s Day Brunch', sub: 'Treat Mum to Something Special · Book Early', tag: 'Seasonal' },
];

// ── REVIEWS DATA ──────────────────────────────────────────
const reviewsData = [
  { stars: 5, text: 'Absolute best coffee shop in the area. The Local Queen Bee drink is something I dream about. The staff makes you feel like visiting family every single time.', name: 'Sarah M.', date: 'March 2026', av: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { stars: 5, text: 'The bee hive waffles are INCREDIBLE. I\'ve been to brunch spots all over Nevada and nothing compares. The vibe, the food, the coffee — all absolutely perfect.', name: 'James T.', date: 'February 2026', av: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { stars: 5, text: 'We booked the Genoa Backyard for our wedding shower and it was magical. The team helped with everything. The charcuterie boards were absolutely stunning!', name: 'Emily R.', date: 'January 2026', av: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { stars: 5, text: 'The Italian Chopped Grinder is out of this world. I\'ve been coming here twice a week. Purity coffee is genuinely the cleanest, most delicious coffee I\'ve ever had.', name: 'Mike C.', date: 'March 2026', av: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
  { stars: 5, text: 'Such a hidden gem in Genoa. The outdoor patio is gorgeous on a sunny morning. Perfect place to slow down and enjoy life. The Dalgona Whip is a must!', name: 'Priya K.', date: 'February 2026', av: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
  { stars: 5, text: 'Flutter & Buzz has ruined other coffee shops for me forever. The matcha latte, the avocado toast, the atmosphere — everything is crafted with real love and care.', name: 'Rachel N.', date: 'March 2026', av: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80' },
];

// ── CART STATE ─────────────────────────────────────────────
let cart = [];

// ── RENDER MENU ───────────────────────────────────────────
function renderMenuCats() {
  const el = document.getElementById('menuCats');
  el.innerHTML = Object.entries(menuData).map(([key, val]) =>
    `<button class="menu-cat${key==='espresso'?' active':''}" data-cat="${key}">${val.label}</button>`
  ).join('');
  el.querySelectorAll('.menu-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('.menu-cat').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenuGrid(btn.dataset.cat);
    });
  });
}

function renderMenuGrid(cat) {
  const items = menuData[cat].items;
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = items.map((item, i) => {
    const qty = getQty(item.name);
    return `
    <div class="menu-card" style="animation-delay:${i*0.045}s">
      <div class="menu-card-img">
        <img src="${item.img}&auto=format&fit=crop" alt="${item.name}" loading="lazy" onerror="this.style.background='var(--bg3)';this.style.display='block'"/>
        <div class="menu-card-badge">${menuData[cat].label}</div>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <div class="menu-price">$${item.price.toFixed(2)}</div>
          <div style="display:flex;gap:0.75rem;align-items:center">
            <div class="qty-wrap">
              <button class="qty-btn" onclick="chQty('${item.name}',${item.price},-1,'mc-${i}')">−</button>
              <span class="qty-val" id="mc-${i}">${qty}</span>
              <button class="qty-btn" onclick="chQty('${item.name}',${item.price},1,'mc-${i}')">+</button>
            </div>
            <button class="add-btn" onclick="addCart('${item.name}',${item.price},'${item.img}','mc-${i}')">+ Add</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── RENDER SPECIALS ────────────────────────────────────────
function renderSpecials() {
  document.getElementById('specialsGrid').innerHTML = specialsData.map(s => `
    <div class="special-card reveal">
      <div class="special-img"><img src="${s.img}&auto=format&fit=crop" alt="${s.name}" loading="lazy"/></div>
      <div class="special-body">
        <div class="special-tag">${s.tag}</div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="special-price">${s.price}</div>
      </div>
    </div>`).join('');
  document.querySelectorAll('.special-card.reveal').forEach(el => ro.observe(el));
}

// ── RENDER GALLERY ─────────────────────────────────────────
let galCurrent = 'all';
let lbItems = [];
let lbIndex = 0;

function renderGalFilters() {
  const cats = ['all', ...new Set(galData.map(g => g.cat))];
  document.getElementById('galFilters').innerHTML = cats.map(c =>
    `<button class="gal-filter${c==='all'?' active':''}" data-cat="${c}">${c.charAt(0).toUpperCase()+c.slice(1)}</button>`
  ).join('');
  document.querySelectorAll('.gal-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gal-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      galCurrent = btn.dataset.cat;
      renderGalGrid();
    });
  });
}

function renderGalGrid() {
  const items = galCurrent === 'all' ? galData : galData.filter(g => g.cat === galCurrent);
  lbItems = items;
  document.getElementById('galGrid').innerHTML = items.map((g, i) => `
    <div class="gal-item ${g.cls}" onclick="openLB(${i})">
      <img src="${g.src}&auto=format&fit=crop" alt="${g.label}" loading="lazy"/>
      <div class="gal-hover">
        <div class="gal-hover-text"><strong>${g.label}</strong><span>${g.sub}</span></div>
      </div>
    </div>`).join('');
}

function openLB(i) {
  lbIndex = i;
  document.getElementById('lbImg').src = lbItems[i].src + '&auto=format&fit=crop&w=1400';
  document.getElementById('lbCaption').textContent = `${lbItems[i].label} — ${lbItems[i].sub}`;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLB() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function lbNav(d) {
  lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
  openLB(lbIndex);
}
document.getElementById('lightbox').addEventListener('click', e => { if (e.target === e.currentTarget) closeLB(); });
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  }
});

// ── RENDER EVENTS ─────────────────────────────────────────
function renderEvents() {
  document.getElementById('eventsList').innerHTML =
    '<div class="events-list">' +
    eventsData.map(ev => `
      <div class="ev-card">
        <div class="ev-date"><div class="d">${ev.day}</div><div class="m">${ev.month}</div></div>
        <div class="ev-info"><h6>${ev.title}</h6><span>${ev.sub}</span></div>
        <span class="ev-tag">${ev.tag}</span>
      </div>`).join('') +
    '</div>';
}

// ── RENDER REVIEWS ─────────────────────────────────────────
let tIdx = 0;
const perPage = () => window.innerWidth < 640 ? 1 : window.innerWidth < 991 ? 2 : 3;

function renderReviews() {
  document.getElementById('testiTrack').innerHTML = reviewsData.map(r => `
    <div class="testi-card" style="flex:0 0 calc(${100/perPage()}% - 1rem);margin:0 0.5rem">
      <div class="testi-stars">${'★'.repeat(r.stars)}</div>
      <div class="testi-quote">"${r.text}"</div>
      <div class="testi-author">
        <div class="testi-av"><img src="${r.av}&auto=format&fit=crop" alt="${r.name}" loading="lazy"/></div>
        <div><div class="testi-name">${r.name}</div><div class="testi-date">${r.date}</div></div>
      </div>
    </div>`).join('');
  renderTDots();
  updateT();
}

function renderTDots() {
  const pages = Math.ceil(reviewsData.length / perPage());
  document.getElementById('testiDots').innerHTML = Array.from({length:pages},(_,i) =>
    `<div class="testi-dot${i===tIdx?' on':''}" onclick="goT(${i})"></div>`).join('');
}

function updateT() {
  const track = document.getElementById('testiTrack');
  if (!track.children[0]) return;
  const cw = track.children[0].offsetWidth + 16;
  track.style.transform = `translateX(-${tIdx * perPage() * cw}px)`;
  renderTDots();
}
function prevT() { const p=Math.ceil(reviewsData.length/perPage()); tIdx=(tIdx-1+p)%p; updateT(); }
function nextT() { const p=Math.ceil(reviewsData.length/perPage()); tIdx=(tIdx+1)%p; updateT(); }
function goT(i) { tIdx=i; updateT(); }
window.addEventListener('resize', () => { tIdx=0; renderReviews(); });

// ── CART LOGIC ─────────────────────────────────────────────
function getQty(name) { return (cart.find(c=>c.name===name)||{qty:0}).qty; }

function addCart(name, price, img, qid) {
  const ex = cart.find(c=>c.name===name);
  if (ex) ex.qty++;
  else cart.push({name, price, img, qty:1});
  refreshQtyDisplay(name);
  updateCartUI();
  toast(`✓ ${name} added`);
}

function chQty(name, price, delta, qid) {
  const ex = cart.find(c=>c.name===name);
  if (delta > 0) { if (ex) ex.qty++; else cart.push({name, price, img:'', qty:1}); }
  else if (ex) { ex.qty = Math.max(0, ex.qty-1); if (!ex.qty) cart = cart.filter(c=>c.name!==name); }
  refreshQtyDisplay(name);
  updateCartUI();
}

function refreshQtyDisplay(name) {
  document.querySelectorAll('.qty-val').forEach((el, i) => {
    const card = el.closest('.menu-card');
    if (card && card.querySelector('.menu-card-name')?.textContent === name)
      el.textContent = getQty(name);
  });
}

function updateCartUI() {
  const total = cart.reduce((s,c)=>s+c.price*c.qty,0);
  const count = cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById('cartDot').textContent = count;
  const body = document.getElementById('drawerBody');
  const foot = document.getElementById('drawerFoot');
  if (!cart.length) {
    body.innerHTML = '<div class="cart-empty-msg"><span class="big-icon">🛒</span><p>Your basket is empty</p></div>';
    foot.style.display = 'none'; return;
  }
  foot.style.display = 'block';
  document.getElementById('drawerTotal').textContent = `$${total.toFixed(2)}`;
  body.innerHTML = cart.map(item => `
    <div class="ci">
      <div class="ci-img"><img src="${item.img}&w=120&q=70&auto=format&fit=crop" alt="${item.name}" loading="lazy" onerror="this.style.background='var(--bg3)'"/></div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">$${(item.price*item.qty).toFixed(2)}</div>
        <div class="ci-q">
          <button class="ci-qb" onclick="cartAdj('${item.name}',-1)">−</button>
          <span class="ci-qv">${item.qty}</span>
          <button class="ci-qb" onclick="cartAdj('${item.name}',1)">+</button>
        </div>
      </div>
      <button class="ci-rm" onclick="removeCI('${item.name}')">🗑</button>
    </div>`).join('');
}

function cartAdj(name, d) {
  const ex = cart.find(c=>c.name===name);
  if (!ex) return;
  ex.qty = Math.max(0, ex.qty+d);
  if (!ex.qty) cart = cart.filter(c=>c.name!==name);
  updateCartUI();
}
function removeCI(name) { cart = cart.filter(c=>c.name!==name); updateCartUI(); }
function clearCart() { cart=[]; updateCartUI(); }

function toggleCart() {
  const open = document.getElementById('cartDrawer').classList.toggle('on');
  document.getElementById('drawerOverlay').classList.toggle('on', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function sendWA() {
  if (!cart.length) { toast('Your basket is empty!'); return; }
  const total = cart.reduce((s,c)=>s+c.price*c.qty,0);
  const notes = document.getElementById('orderNotes').value;
  let msg = '🐝 *Flutter & Buzz Order*\n\n';
  cart.forEach(c => { msg += `• ${c.name} x${c.qty} — $${(c.price*c.qty).toFixed(2)}\n`; });
  msg += `\n*Total: $${total.toFixed(2)}*`;
  if (notes) msg += `\n\n*Notes:* ${notes}`;
  msg += '\n\nPlease confirm. Thank you! 🍯';
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── RESERVATION ────────────────────────────────────────────
function submitRes(e) {
  e.preventDefault();
  const name = document.getElementById('rName').value;
  const phone = document.getElementById('rPhone').value;
  const date = document.getElementById('rDate').value;
  const time = document.getElementById('rTime').value;
  const guests = document.getElementById('rGuests').value;
  const occ = document.getElementById('rOccasion').value;
  const notes = document.getElementById('rNotes').value;
  let msg = `🐝 *Flutter & Buzz — Table Reservation*\n\n`;
  msg += `*Name:* ${name}\n*Phone:* ${phone}\n*Date:* ${date}\n*Time:* ${time}\n*Guests:* ${guests}\n*Occasion:* ${occ}`;
  if (notes) msg += `\n*Requests:* ${notes}`;
  msg += '\n\nPlease confirm my reservation. Thank you! 🍯';
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank');
  toast('🎉 Reservation sent via WhatsApp!');
  e.target.reset();
}

// ── TOAST ──────────────────────────────────────────────────
function toast(msg) {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity='0'; el.style.transform='translateX(-20px)'; el.style.transition='all 0.3s'; setTimeout(()=>el.remove(),300); }, 2500);
}

// ── INIT ───────────────────────────────────────────────────
renderMenuCats();
renderMenuGrid('espresso');
renderSpecials();
renderGalFilters();
renderGalGrid();
renderEvents();
renderReviews();

// Re-observe newly added reveal elements
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.on)').forEach(el => ro.observe(el));
}, 100);