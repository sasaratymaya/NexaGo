let selectedTopUp = 200000;
let saldo = 245800;
let liked = true;

function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  // Update sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  const map = {
    'screen-home': 'nav-home',
    'screen-ride': 'nav-ride',
    'screen-food': 'nav-food',
    'screen-live': 'nav-live',
    'screen-wallet': 'nav-wallet',
    'screen-profile': 'nav-profile',
  };
  const navId = map[screenId];
  if (navId) {
    const el = document.getElementById(navId);
    if (el) el.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function selectVehicle(el, name, price) {
  document.querySelectorAll('#screen-ride .vehicle-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.querySelector('#screen-ride .btn-primary').textContent = `Pesan NexaRide — ${price}`;
}

function bookRide() {
  if (saldo < 12000) { showToast('Saldo tidak cukup. Isi saldo dulu!'); return; }
  showToast('🛵 Driver sedang mencari kamu...');
  setTimeout(() => showToast('✅ Driver ditemukan! ETA 3 menit'), 2500);
}

function setFoodCat(el) {
  document.querySelectorAll('#foodCats .cat-pill').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  showToast(`Menampilkan kategori: ${el.textContent}`);
}

function setLiveTab(el) {
  document.querySelectorAll('.nl-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  showToast(`Tab: ${el.textContent}`);
}

function toggleLike() {
  liked = !liked;
  const btn = document.getElementById('likeBtn');
  const icon = document.getElementById('likeIcon');
  const count = document.getElementById('likeCount');
  btn.classList.toggle('liked', liked);
  icon.className = liked ? 'ti ti-heart-filled' : 'ti ti-heart';
  count.textContent = liked ? '24.5K' : '24.4K';
  if (liked) showToast('❤️ Video disukai!');
}

function orderFood(name, price) {
  showToast(`🍽️ Memesan dari ${name}...`);
  setTimeout(() => showToast(`✅ Pesanan dikonfirmasi! ${price}`), 2200);
}

function openTopUp() {
  document.getElementById('topupModal').classList.add('show');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

function selectTopUp(el, amount) {
  document.querySelectorAll('#topupModal .vehicle-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedTopUp = amount;
  document.getElementById('topupBtn').textContent = `Top Up Rp ${amount.toLocaleString('id-ID')}`;
}

function doTopUp() {
  saldo += selectedTopUp;
  const fmt = 'Rp ' + saldo.toLocaleString('id-ID');
  document.getElementById('saldo-sidebar').textContent = fmt;
  document.getElementById('wallet-amount').textContent = fmt;
  closeModal('topupModal');
  showToast(`✅ Top Up Rp ${selectedTopUp.toLocaleString('id-ID')} berhasil!`);
}

setInterval(() => {
  document.querySelectorAll('.driver-dot').forEach(d => {
    const x = (Math.random() - 0.5) * 8;
    const y = (Math.random() - 0.5) * 8;
    d.style.transition = 'transform 2s ease';
    d.style.transform = `translate(${x}px, ${y}px)`;
  });
}, 3000);