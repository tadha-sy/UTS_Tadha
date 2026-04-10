// ---- SOAL 4: VALIDASI FORM ----

const form = document.getElementById('regForm');

function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
  document.querySelectorAll('input, select').forEach(el => el.classList.remove('invalid'));
}

function showError(fieldId, errId, msg) {
  const field = document.getElementById(fieldId);
  const err = document.getElementById(errId);
  if (field) field.classList.add('invalid');
  if (err) err.textContent = msg;
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isPositiveNumber(val) {
  const num = Number(val);
  return !isNaN(num) && num > 0;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors();
  let valid = true;

  // Validasi Nama (wajib, tidak boleh kosong)
  const nama = document.getElementById('nama').value.trim();
  if (!nama) {
    showError('nama', 'err-nama', '⚠ Nama lengkap wajib diisi.');
    valid = false;
  }

  // Validasi Email (wajib + format valid)
  const email = document.getElementById('email').value.trim();
  if (!email) {
    showError('email', 'err-email', '⚠ Email wajib diisi.');
    valid = false;
  } else if (!isEmailValid(email)) {
    showError('email', 'err-email', '⚠ Format email tidak valid. Contoh: nama@domain.com');
    valid = false;
  }

  // Validasi Password (wajib, min 8 karakter)
  const password = document.getElementById('password').value;
  if (!password) {
    showError('password', 'err-password', '⚠ Password wajib diisi.');
    valid = false;
  } else if (password.length < 8) {
    showError('password', 'err-password', '⚠ Password minimal 8 karakter.');
    valid = false;
  }

  // Validasi Nomor/Harga (wajib + harus angka positif)
  const telepon = document.getElementById('telepon').value.trim();
  if (!telepon) {
    showError('telepon', 'err-telepon', '⚠ Nomor telepon / harga tiket wajib diisi.');
    valid = false;
  } else if (!isPositiveNumber(telepon)) {
    showError('telepon', 'err-telepon', '⚠ Harus berupa angka positif (contoh: 628123456789 atau 500000).');
    valid = false;
  }

  // Validasi Jenis Acara (select wajib dipilih)
  const jenis = document.getElementById('jenis').value;
  if (!jenis) {
    showError('jenis', 'err-jenis', '⚠ Silakan pilih jenis acara.');
    valid = false;
  }

  // Validasi Gender (radio wajib dipilih)
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById('err-gender').textContent = '⚠ Silakan pilih gender.';
    valid = false;
  }

  // Jika semua valid, tampilkan pesan sukses
  if (valid) {
    showToast('✓ Pendaftaran berhasil! Kami akan menghubungi Anda segera.');
    form.reset();
    clearErrors();
  }
});

// Real-time validation feedback
document.getElementById('email').addEventListener('input', function () {
  const err = document.getElementById('err-email');
  if (this.value && !isEmailValid(this.value)) {
    err.textContent = '⚠ Format email belum valid.';
    this.classList.add('invalid');
  } else {
    err.textContent = '';
    this.classList.remove('invalid');
  }
});

document.getElementById('telepon').addEventListener('input', function () {
  const err = document.getElementById('err-telepon');
  if (this.value && !isPositiveNumber(this.value)) {
    err.textContent = '⚠ Harus berupa angka positif.';
    this.classList.add('invalid');
  } else {
    err.textContent = '';
    this.classList.remove('invalid');
  }
});

// ---- SOAL 5: KATALOG ITEM DINAMIS (JavaScript DOM) ----

// Array of objects sebagai penyimpan data (min. 4 item default)
let katalogItems = [
  { id: 1, nama: 'Dekorasi Bunga Segar', kategori: 'Dekorasi', harga: 5000000 },
  { id: 2, nama: 'Sound System Premium', kategori: 'Audio Visual', harga: 12000000 },
  { id: 3, nama: 'Katering Bintang Lima', kategori: 'F&B', harga: 8500000 },
  { id: 4, nama: 'Dokumentasi Profesional', kategori: 'Fotografi', harga: 7000000 },
];

let nextId = 5;

function formatRupiah(angka) {
  return 'Rp ' + Number(angka).toLocaleString('id-ID');
}

function renderItems() {
  const container = document.getElementById('item-list');
  container.innerHTML = '';

  if (katalogItems.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;width:100%;padding:2rem 0;">Belum ada item. Tambahkan item baru di atas.</p>';
    return;
  }

  katalogItems.forEach(function (item) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.setAttribute('data-id', item.id);
    card.innerHTML = `
      <span class="item-kat">${escapeHTML(item.kategori)}</span>
      <h4>${escapeHTML(item.nama)}</h4>
      <div class="item-harga">${formatRupiah(item.harga)}</div>
      <button class="btn-hapus" onclick="hapusItem(${item.id})">🗑 Hapus</button>
    `;
    container.appendChild(card);
  });
}

function tambahItem() {
  const nama = document.getElementById('item-nama').value.trim();
  const kat = document.getElementById('item-kat').value.trim();
  const harga = document.getElementById('item-harga').value.trim();
  const errEl = document.getElementById('err-item');

  // Validasi input tambah item
  if (!nama || !kat || !harga) {
    errEl.textContent = '⚠ Semua field (nama, kategori, harga) wajib diisi.';
    return;
  }

  if (!isPositiveNumber(harga)) {
    errEl.textContent = '⚠ Harga harus berupa angka positif.';
    return;
  }

  errEl.textContent = '';

  // Tambah ke array
  katalogItems.push({
    id: nextId++,
    nama: nama,
    kategori: kat,
    harga: Number(harga),
  });

  // Bersihkan form
  document.getElementById('item-nama').value = '';
  document.getElementById('item-kat').value = '';
  document.getElementById('item-harga').value = '';

  // Re-render
  renderItems();
  showToast('✓ Item "' + nama + '" berhasil ditambahkan!');
}

function hapusItem(id) {
  const item = katalogItems.find(i => i.id === id);
  katalogItems = katalogItems.filter(function (i) { return i.id !== id; });
  renderItems();
  if (item) showToast('🗑 Item "' + item.nama + '" dihapus.');
}

// Sanitasi HTML untuk mencegah XSS
function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ---- TOAST NOTIFICATION ----
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(function () {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(function () { toast.remove(); }, 300);
  }, 3000);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', function () {
  renderItems();
});
