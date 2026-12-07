// === KONFIGURASI PIN ADMIN (Ganti sesuai keinginan) ===
const PIN_ADMIN = "123456";

const STORAGE_KEYS = {
  jadwal: "pba2_jadwal_v3",
  pengurus: "pba2_pengurus_v3",
  pj: "pba2_pj_v3",
  mahasiswa: "pba2_mahasiswa_v3",
  tugas: "pba2_tugas_v3",
  spill: "pba2_spill_v3",
  custom: "pba2_custom_v3",
  waLink: "pba2_walink_v3"
};

// === DATA DEFAULT ===
const jadwalDefault = [
  { hari: "Senin", jam: "08:30 - 10:00", kode: "UIN 1001", matkul: "PANCASILA", sks: 2, kelas: "SNT-1", dosen: "ANDI SAPUTRA, M.B.ed", ruang: "Saintek Teater Lt 1 Jakabaring SNT" },
  { hari: "Senin", jam: "14:00 - 15:30", kode: "UIN 1002", matkul: "BAHASA INDONESIA", sks: 2, kelas: "SNT-2", dosen: "MUHAMMAD WALIDIN, S.Ag., M.Hum", ruang: "Saintek Teater Lt 1 Jakabaring SNT" },
  { hari: "Selasa", jam: "08:30 - 10:00", kode: "UIN 1005", matkul: "BAHASA ARAB", sks: 2, kelas: "SNT-1", dosen: "ALIHAN SATRA, M.Pd", ruang: "Saintek Teater Lt 1 Jakabaring SNT" },
  { hari: "Selasa", jam: "14:00 - 15:30", kode: "UIN 1006", matkul: "BAHASA INGGRIS", sks: 2, kelas: "SNT-1", dosen: "Dr. DEWI WARNA, M.Pd", ruang: "Saintek Teater Lt 1 Jakabaring SNT" },
  { hari: "Rabu", jam: "09:01 - 10:30", kode: "PBA 1092", matkul: "IMLA DAN KOMPUTER ARAB", sks: 2, kelas: "26042", dosen: "Aisyah Permata, M.Pd", ruang: "PBA 05 AL-FARABBI 05" },
  { hari: "Rabu", jam: "10:31 - 12:00", kode: "PBA 1052", matkul: "SHOROF LIL MUBTADI'", sks: 2, kelas: "26042", dosen: "WASILAH, M.A", ruang: "PBA 01 AL-FARABBI 01" },
  { hari: "Rabu", jam: "14:31 - 16:00", kode: "PBA 1042", matkul: "NAHWU LIL MUBTADI'", sks: 2, kelas: "26042", dosen: "Feri Hidayat, M.Pd", ruang: "PBA 01 AL-FARABBI 01" },
  { hari: "Kamis", jam: "07:30 - 09:00", kode: "PBA 1032", matkul: "QIROAH LIL MUBTADI'", sks: 2, kelas: "26042", dosen: "Kemas Muhammad, M.A", ruang: "PBA 02 AL-FARABBI 02" },
  { hari: "Kamis", jam: "09:01 - 10:30", kode: "PBA 1022", matkul: "KALAM LIL MUBTADI'", sks: 2, kelas: "26042", dosen: "IRMANSYAH, M.Pd.I", ruang: "PBA 04 AL-FARABBI 04" },
  { hari: "Kamis", jam: "14:31 - 16:00", kode: "PBA 1012", matkul: "ISTIMA LIL MUBTADI'", sks: 2, kelas: "26042", dosen: "RENDI SABANA, M.Pd.I", ruang: "PBA 01 AL-FARABBI 01" }
];

const pengurusDefault = [
  { jabatan: "Ketua Kelas", nama: "Rama Dwi Putra" },
  { jabatan: "Wakil Ketua", nama: "Nabila Anggraini Putri" },
  { jabatan: "Sekretaris", nama: "Muhammad Aristo Pratama (Bang Aris)" },
  { jabatan: "Bendahara", nama: "Anita Almunawaroh" }
];

const pjDefault = [
  { matkul: "Imla dan Komputer Arab", nama: "Silvia Marsya Nadira", wa: "" },
  { matkul: "Shorof lil Mubtadi'", nama: "Syarifah", wa: "" },
  { matkul: "Nahwu lil Mubtadi'", nama: "Muhammad Faruq Al-Wafi", wa: "" },
  { matkul: "Qiroah lil Mubtadi'", nama: "Malika Hifzan", wa: "" },
  { matkul: "Kalam lil Mubtadi'", nama: "Husaina", wa: "" },
  { matkul: "Istima lil Mubtadi'", nama: "Rama Dwi Putra", wa: "" }
];

const mahasiswaDefault = [
  { nama: "MUHAMMAD AMIN MAULANA", nim: "261021090001", gender: "Laki-laki" },
  { nama: "NAZILLA FITRY AMALIA", nim: "261021090005", gender: "Perempuan" },
  { nama: "MALIKA HIFZAN", nim: "261021090008", gender: "Laki-laki" },
  { nama: "SYARIFAH", nim: "261021090009", gender: "Perempuan" },
  { nama: "NANDA RADITYA", nim: "261021090011", gender: "Laki-laki" },
  { nama: "INDAH SETIA", nim: "261021090012", gender: "Perempuan" },
  { nama: "ZAKIYATUN NAFSI", nim: "261021090013", gender: "Perempuan" },
  { nama: "ALVI ATUL ULYA", nim: "261021090014", gender: "Perempuan" },
  { nama: "MUHAMMAD HASYIR ABQHORI", nim: "261021090015", gender: "Laki-laki" },
  { nama: "RAMA DWI PUTRA", nim: "261021090016", gender: "Laki-laki" },
  { nama: "FAIZZAH NURRAMADANI", nim: "261021090017", gender: "Perempuan" },
  { nama: "CHELSEA AGUSTIN", nim: "261021090018", gender: "Perempuan" },
  { nama: "HUSAINA", nim: "261021090019", gender: "Perempuan" },
  { nama: "Muhammad Aristo Pratama", nim: "261041090026", gender: "Laki-laki" },
  { nama: "M. Rizki Alparisi", nim: "261041090027", gender: "Laki-laki" },
  { nama: "Muzakar Anggini", nim: "261041090031", gender: "Laki-laki" },
  { nama: "Silvia Marsya Nadira", nim: "261041090032", gender: "Perempuan" },
  { nama: "Dona Alpina", nim: "261041090033", gender: "Perempuan" },
  { nama: "ANITA ALMUNAWARAH", nim: "261041090035", gender: "Perempuan" },
  { nama: "Nabila Anggraini Putri", nim: "261161090039", gender: "Perempuan" },
  { nama: "Muhammad Faruq Al Wafi", nim: "261161090042", gender: "Laki-laki" }
];

const tugasDefault = [
  {
    id: 1,
    matkul: "SHOROF LIL MUBTADI'",
    judul: "Menyetorkan tasrif istilahiyah fi'il tsulatsi mujarrad",
    deadline: "Rabu depan",
    catatan: "Siapkan buku catatan masing-masing.",
    selesai: false
  }
];

const spillDefault = [
  {
    id: 1,
    pengirim: "Anonim",
    tag: "Spill Receh",
    isi: "Jujurly kelas PBA 2 Al-Ittihad paling kompak kalau udah urusan ngabarin dosen masuk atau belum.",
    foto: "",
    likes: 5,
    pinned: true,
    waktu: "Hari ini"
  }
];

const customDefault = [
  {
    id: 101,
    kategori: "Info Kelas",
    judul: "Portal PBA 2 Al-Ittihad",
    deskripsi: "Admin dapat menambah galeri foto, link Google Drive materi, atau fitur tambahan baru dari Mode Admin.",
    foto: "",
    linkLabel: "Gabung Grup WA",
    linkUrl: "https://chat.whatsapp.com/LRmRscK8mc06NAlAMD1LVM?s=cl&p=a&iam=2"
  }
];

const WA_LINK_DEFAULT = "https://chat.whatsapp.com/LRmRscK8mc06NAlAMD1LVM?s=cl&p=a&iam=2";

// === HELPER STORAGE & FORMAT ===
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatNomorWA(nomor) {
  let bersih = String(nomor || "").replace(/\D/g, "");
  if (bersih.startsWith("0")) bersih = "62" + bersih.slice(1);
  return bersih;
}

function prosesUploadGambar(fileInput, urlInput) {
  return new Promise((resolve) => {
    const urlText = (urlInput?.value || "").trim();
    const file = fileInput?.files?.[0];
    if (!file) {
      resolve(urlText);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 720;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = () => resolve(urlText);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(urlText);
    reader.readAsDataURL(file);
  });
}

// === STATE ===
let jadwalKuliah = loadStorage(STORAGE_KEYS.jadwal, jadwalDefault);
let pengurusInti = loadStorage(STORAGE_KEYS.pengurus, pengurusDefault);
let pjMatkul = loadStorage(STORAGE_KEYS.pj, pjDefault);
let daftarMahasiswa = loadStorage(STORAGE_KEYS.mahasiswa, mahasiswaDefault);
let daftarTugas = loadStorage(STORAGE_KEYS.tugas, tugasDefault);
let daftarSpill = loadStorage(STORAGE_KEYS.spill, spillDefault);
let daftarCustom = loadStorage(STORAGE_KEYS.custom, customDefault);
let waGroupLink = localStorage.getItem(STORAGE_KEYS.waLink) || WA_LINK_DEFAULT;

let isAdminMode = false;
let currentFilterHari = "Semua";
let activeGender = "Semua";

function terapkanLinkWA() {
  document.querySelectorAll('a[href*="chat.whatsapp.com"]').forEach((a) => {
    a.href = waGroupLink;
  });
}

// === WAKTU & STATUS REAL-TIME ===
const urutanHari = { Minggu: 0, Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };
const namaHariList = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function ubahKeMenit(jamStr) {
  const [jam, menit] = String(jamStr || "00:00").trim().split(":").map(Number);
  return (jam || 0) * 60 + (menit || 0);
}

function cekStatusMatkul(item) {
  const sekarang = new Date();
  const hariIniIndex = sekarang.getDay();
  const menitSekarang = sekarang.getHours() * 60 + sekarang.getMinutes();
  const hariMatkulIndex = urutanHari[item.hari];
  const [mulaiStr, selesaiStr] = String(item.jam || "00:00-00:00").split("-");
  const menitMulai = ubahKeMenit(mulaiStr);
  const menitSelesai = ubahKeMenit(selesaiStr);

  if (hariIniIndex === hariMatkulIndex) {
    if (menitSekarang >= menitMulai && menitSekarang <= menitSelesai) {
      return { status: "live", label: `<span class="dot-live"></span> Sedang Berlangsung`, badgeClass: "status-live", cardClass: "card-live" };
    }
    if (menitSekarang < menitMulai) {
      return { status: "upcoming", label: "Belum Masuk", badgeClass: "status-upcoming", cardClass: "" };
    }
    return { status: "done", label: "✓ Selesai", badgeClass: "status-done", cardClass: "card-done" };
  }

  if (hariIniIndex > hariMatkulIndex) {
    return { status: "done", label: "✓ Selesai", badgeClass: "status-done", cardClass: "card-done" };
  }

  return { status: "upcoming", label: "Belum Masuk", badgeClass: "status-upcoming", cardClass: "" };
}

const dayFiltersEl = document.getElementById("dayFilters");
let clockBar = null;
if (dayFiltersEl && dayFiltersEl.parentNode) {
  clockBar = document.createElement("div");
  clockBar.className = "live-clock-bar";
  dayFiltersEl.parentNode.insertBefore(clockBar, dayFiltersEl);
}

function updateJamLive() {
  if (!clockBar) return;
  const now = new Date();
  const namaHari = namaHariList[now.getDay()];
  const jam = String(now.getHours()).padStart(2, "0");
  const menit = String(now.getMinutes()).padStart(2, "0");
  const detik = String(now.getSeconds()).padStart(2, "0");
  const mkAktif = jadwalKuliah.find((mk) => cekStatusMatkul(mk).status === "live");
  const infoAktif = mkAktif
    ? ` • Sedang Masuk: <strong>${mkAktif.matkul}</strong>`
    : ` • Tidak ada perkuliahan aktif saat ini`;
  clockBar.innerHTML = `🕒 ${namaHari}, ${jam}:${menit}:${detik} WIB${infoAktif}`;
}

// === NOTIFIKASI 10 MENIT SEBELUM & SAAT MASUK MK ===
const toastContainer = document.createElement("div");
toastContainer.className = "inapp-toast-container";
document.body.appendChild(toastContainer);

let notifStatusText = null;
let btnEnableNotif = null;
const notifTerkirim = new Set();

if (dayFiltersEl && dayFiltersEl.parentNode) {
  const notifToolbar = document.createElement("div");
  notifToolbar.className = "notif-toolbar";
  notifToolbar.innerHTML = `
    <button type="button" class="btn-notif-enable" id="btnEnableNotif">🔔 Aktifkan Notif MK</button>
    <button type="button" class="btn-notif-test" id="btnTestNotif">Tes Notif</button>
    <span class="notif-status-text" id="notifStatusText">Status notif: mengecek...</span>
  `;
  dayFiltersEl.parentNode.insertBefore(notifToolbar, dayFiltersEl);

  btnEnableNotif = document.getElementById("btnEnableNotif");
  notifStatusText = document.getElementById("notifStatusText");

  btnEnableNotif.addEventListener("click", async () => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      await Notification.requestPermission();
    }
    updateStatusNotifUI();
  });

  document.getElementById("btnTestNotif").addEventListener("click", () => {
    kirimNotifikasiMK(
      "Tes Pengingat MK",
      "SHOROF LIL MUBTADI' (10 Menit Lagi)",
      "Ruang: PBA 01 AL-FARABBI 01 • Dosen: WASILAH, M.A"
    );
  });
}

function updateStatusNotifUI() {
  if (!notifStatusText || !btnEnableNotif) return;
  if (!("Notification" in window)) {
    notifStatusText.textContent = "Pakai notif layar web";
    btnEnableNotif.style.display = "none";
    return;
  }
  if (Notification.permission === "granted") {
    notifStatusText.textContent = "Notif browser aktif";
    btnEnableNotif.textContent = "🔔 Notif Aktif";
  } else if (Notification.permission === "denied") {
    notifStatusText.textContent = "Notif browser diblokir";
    btnEnableNotif.textContent = "🔔 Izin Diblokir";
  } else {
    notifStatusText.textContent = "Klik untuk izinkan notif";
    btnEnableNotif.textContent = "🔔 Aktifkan Notif MK";
  }
}

function tampilkanToastInApp(tag, judul, pesan) {
  const toast = document.createElement("div");
  toast.className = "inapp-toast";
  toast.innerHTML = `
    <div class="inapp-toast-header">
      <span class="inapp-toast-tag">${tag}</span>
      <button type="button" class="inapp-toast-close" aria-label="Tutup">&times;</button>
    </div>
    <div class="inapp-toast-title">${judul}</div>
    <div class="inapp-toast-body">${pesan}</div>
  `;
  toast.querySelector(".inapp-toast-close").addEventListener("click", () => toast.remove());
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 10000);
}

function kirimNotifikasiMK(tag, judul, pesan) {
  tampilkanToastInApp(tag, judul, pesan);
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(`${tag} — ${judul}`, { body: pesan });
    } catch (err) {
      console.error(err);
    }
  }
}

function cekNotifikasiJadwal() {
  const sekarang = new Date();
  const hariIniNama = namaHariList[sekarang.getDay()];
  const tanggalKunci = `${sekarang.getFullYear()}-${sekarang.getMonth() + 1}-${sekarang.getDate()}`;
  const menitSekarang = sekarang.getHours() * 60 + sekarang.getMinutes();

  jadwalKuliah.forEach((item) => {
    if (item.hari !== hariIniNama) return;
    const [mulaiStr] = String(item.jam || "00:00-00:00").split("-");
    const selisihMenit = ubahKeMenit(mulaiStr) - menitSekarang;

    if (selisihMenit === 10) {
      const keyPre = `${tanggalKunci}-${item.kode}-pre10`;
      if (!notifTerkirim.has(keyPre)) {
        notifTerkirim.add(keyPre);
        kirimNotifikasiMK("10 Menit Sebelum Masuk MK", item.matkul, `Mulai jam ${item.jam} di ${item.ruang}`);
      }
    }
    if (selisihMenit === 0) {
      const keyStart = `${tanggalKunci}-${item.kode}-start`;
      if (!notifTerkirim.has(keyStart)) {
        notifTerkirim.add(keyStart);
        kirimNotifikasiMK("Waktu Masuk MK!", item.matkul, `Perkuliahan dimulai (${item.jam}) • ${item.ruang}`);
      }
    }
  });
}

// === RENDER JADWAL ===
const scheduleGrid = document.getElementById("scheduleGrid");
let jadwalAdminPanel = null;
if (scheduleGrid && scheduleGrid.parentNode) {
  jadwalAdminPanel = document.createElement("div");
  jadwalAdminPanel.className = "admin-editor-panel";
  scheduleGrid.parentNode.appendChild(jadwalAdminPanel);
}

function renderJadwal(filterHari = currentFilterHari) {
  currentFilterHari = filterHari;
  if (scheduleGrid) {
    const filtered = filterHari === "Semua" ? jadwalKuliah : jadwalKuliah.filter((i) => i.hari === filterHari);
    scheduleGrid.innerHTML = filtered
      .map((item) => {
        const st = cekStatusMatkul(item);
        return `
          <article class="course-card ${st.cardClass}">
            <div class="status-row">
              <span class="status-badge ${st.badgeClass}">${st.label}</span>
              <span class="code-pill">${item.kode} (${item.sks} SKS)</span>
            </div>
            <div class="course-top">
              <span class="day-pill">${item.hari} • ${item.jam}</span>
            </div>
            <h3>${item.matkul}</h3>
            <ul class="course-meta">
              <li><strong>Dosen:</strong> ${item.dosen}</li>
              <li><strong>Ruang:</strong> ${item.ruang}</li>
              <li><strong>Kelas:</strong> ${item.kelas}</li>
            </ul>
          </article>
        `;
      })
      .join("");
  }
  renderJadwalAdmin();
}

function renderJadwalAdmin() {
  if (!jadwalAdminPanel) return;
  if (!isAdminMode) {
    jadwalAdminPanel.style.display = "none";
    return;
  }
  jadwalAdminPanel.style.display = "block";
  jadwalAdminPanel.innerHTML = `
    <h4 style="color: var(--emerald-dark); margin-bottom: 0.75rem;">✏️ Edit Semua Jadwal Kuliah (Admin)</h4>
    ${jadwalKuliah
      .map(
        (item, idx) => `
      <div class="admin-item-box">
        <div class="admin-item-grid">
          <input type="text" class="admin-input" id="j-hari-${idx}" value="${item.hari}" placeholder="Hari" />
          <input type="text" class="admin-input" id="j-jam-${idx}" value="${item.jam}" placeholder="Jam" />
          <input type="text" class="admin-input" id="j-kode-${idx}" value="${item.kode}" placeholder="Kode MK" />
          <input type="text" class="admin-input" id="j-matkul-${idx}" value="${item.matkul}" placeholder="Nama MK" />
          <input type="number" class="admin-input" id="j-sks-${idx}" value="${item.sks}" placeholder="SKS" />
          <input type="text" class="admin-input" id="j-kelas-${idx}" value="${item.kelas}" placeholder="Kelas" />
          <input type="text" class="admin-input" id="j-dosen-${idx}" value="${item.dosen}" placeholder="Dosen" />
          <input type="text" class="admin-input" id="j-ruang-${idx}" value="${item.ruang}" placeholder="Ruang" />
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn-save-pj" data-save-jadwal="${idx}">Simpan Baris</button>
          <button type="button" class="btn-delete-pj" data-del-jadwal="${idx}">Hapus</button>
        </div>
      </div>
    `
      )
      .join("")}
    <button type="button" class="btn-save-pj" id="btnTambahJadwal">+ Tambah Mata Kuliah Baru</button>
  `;
}

jadwalAdminPanel?.addEventListener("click", (e) => {
  const saveIdx = e.target.dataset.saveJadwal;
  if (saveIdx !== undefined) {
    const i = Number(saveIdx);
    jadwalKuliah[i] = {
      hari: document.getElementById(`j-hari-${i}`).value.trim(),
      jam: document.getElementById(`j-jam-${i}`).value.trim(),
      kode: document.getElementById(`j-kode-${i}`).value.trim(),
      matkul: document.getElementById(`j-matkul-${i}`).value.trim(),
      sks: Number(document.getElementById(`j-sks-${i}`).value) || 2,
      kelas: document.getElementById(`j-kelas-${i}`).value.trim(),
      dosen: document.getElementById(`j-dosen-${i}`).value.trim(),
      ruang: document.getElementById(`j-ruang-${i}`).value.trim()
    };
    saveStorage(STORAGE_KEYS.jadwal, jadwalKuliah);
    renderJadwal();
    alert("Jadwal tersimpan!");
    return;
  }
  const delIdx = e.target.dataset.delJadwal;
  if (delIdx !== undefined) {
    jadwalKuliah.splice(Number(delIdx), 1);
    saveStorage(STORAGE_KEYS.jadwal, jadwalKuliah);
    renderJadwal();
    return;
  }
  if (e.target.id === "btnTambahJadwal") {
    jadwalKuliah.push({ hari: "Senin", jam: "08:00 - 09:30", kode: "PBA 0000", matkul: "MATA KULIAH BARU", sks: 2, kelas: "26042", dosen: "Nama Dosen", ruang: "Ruang Kuliah" });
    saveStorage(STORAGE_KEYS.jadwal, jadwalKuliah);
    renderJadwal();
  }
});

document.querySelectorAll("#dayFilters .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector("#dayFilters .active")?.classList.remove("active");
    btn.classList.add("active");
    renderJadwal(btn.dataset.day);
  });
});

// === PAPAN TUGAS ===
const taskListEl = document.getElementById("taskList");
const emptyTaskMsgEl = document.getElementById("emptyTaskMsg");
const adminTaskFormBox = document.getElementById("adminTaskFormBox");

function renderTugas() {
  if (!taskListEl) return;
  if (adminTaskFormBox) adminTaskFormBox.style.display = isAdminMode ? "block" : "none";

  if (!daftarTugas.length) {
    taskListEl.innerHTML = "";
    if (emptyTaskMsgEl) emptyTaskMsgEl.style.display = "block";
    return;
  }
  if (emptyTaskMsgEl) emptyTaskMsgEl.style.display = "none";

  taskListEl.innerHTML = daftarTugas
    .map(
      (t) => `
      <div class="task-card ${t.selesai ? "done" : ""}">
        <div class="task-top">
          <span class="task-matkul-badge">${t.matkul}</span>
          <span class="task-deadline">Deadline: ${t.deadline || "-"}</span>
        </div>
        <h4 class="task-title">${t.judul}</h4>
        <p class="task-note">${t.catatan || (t.selesai ? "Status: Selesai" : "Status: Aktif")}</p>
        <div class="task-actions">
          ${
            isAdminMode
              ? `<button type="button" class="btn-pj-copy" data-toggle-task="${t.id}">${t.selesai ? "Tandai Belum" : "Tandai Selesai"}</button>
                 <button type="button" class="btn-delete-pj" data-del-task="${t.id}">Hapus Tugas</button>`
              : `<span class="gender-tag ${t.selesai ? "male" : "female"}">${t.selesai ? "Selesai" : "Menunggu"}</span>`
          }
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("btnAddTask")?.addEventListener("click", () => {
  const matkul = document.getElementById("taskMatkulInput").value;
  const judul = document.getElementById("taskJudulInput").value.trim();
  const deadline = document.getElementById("taskDeadlineInput").value.trim();
  const catatan = document.getElementById("taskCatatanInput").value.trim();
  if (!judul) {
    alert("Isi dulu judul/ringkasan tugasnya!");
    return;
  }
  daftarTugas.unshift({ id: Date.now(), matkul, judul, deadline: deadline || "Menyesuaikan dosen", catatan, selesai: false });
  saveStorage(STORAGE_KEYS.tugas, daftarTugas);
  document.getElementById("taskJudulInput").value = "";
  document.getElementById("taskDeadlineInput").value = "";
  document.getElementById("taskCatatanInput").value = "";
  renderTugas();
});

taskListEl?.addEventListener("click", (e) => {
  const toggleId = e.target.dataset.toggleTask;
  if (toggleId) {
    const target = daftarTugas.find((x) => String(x.id) === String(toggleId));
    if (target) {
      target.selesai = !target.selesai;
      saveStorage(STORAGE_KEYS.tugas, daftarTugas);
      renderTugas();
    }
    return;
  }
  const delId = e.target.dataset.delTask;
  if (delId) {
    daftarTugas = daftarTugas.filter((x) => String(x.id) !== String(delId));
    saveStorage(STORAGE_KEYS.tugas, daftarTugas);
    renderTugas();
  }
});

// === PAPAN SPILL ===
const spillGridEl = document.getElementById("spillGrid");
const emptySpillMsgEl = document.getElementById("emptySpillMsg");
const adminSpillPhotoBox = document.getElementById("adminSpillPhotoBox");

function renderSpill() {
  if (!spillGridEl) return;
  if (adminSpillPhotoBox) adminSpillPhotoBox.style.display = isAdminMode ? "block" : "none";

  if (!daftarSpill.length) {
    spillGridEl.innerHTML = "";
    if (emptySpillMsgEl) emptySpillMsgEl.style.display = "block";
    return;
  }
  if (emptySpillMsgEl) emptySpillMsgEl.style.display = "none";

  const terurut = [...daftarSpill].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  spillGridEl.innerHTML = terurut
    .map(
      (item) => `
      <article class="spill-card ${item.pinned ? "pinned" : ""}">
        <div>
          <div class="spill-header">
            <span class="spill-tag">${item.pinned ? "📌 " : ""}${item.tag}</span>
            <span class="spill-time">${item.waktu || "Baru saja"}</span>
          </div>
          ${item.foto ? `<img src="${item.foto}" alt="Foto Spill" class="spill-photo" />` : ""}
          <p class="spill-body">${item.isi}</p>
        </div>
        <div class="spill-footer">
          <span class="spill-author">Dari: ${item.pengirim || "Anonim"}</span>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-like-spill" data-like-spill="${item.id}">❤️ ${item.likes || 0}</button>
            ${
              isAdminMode
                ? `<button type="button" class="btn-pj-copy" data-pin-spill="${item.id}">${item.pinned ? "Lepas Pin" : "Pin"}</button>
                   <button type="button" class="btn-delete-pj" data-del-spill="${item.id}">Hapus</button>`
                : ""
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

document.getElementById("btnSendSpill")?.addEventListener("click", async () => {
  const pengirim = document.getElementById("spillSenderInput").value.trim() || "Anonim";
  const tag = document.getElementById("spillTagInput").value;
  const isi = document.getElementById("spillTextInput").value.trim();
  if (!isi) {
    alert("Tulis dulu isi spill atau pesannya!");
    return;
  }

  let foto = "";
  if (isAdminMode) {
    foto = await prosesUploadGambar(document.getElementById("spillPhotoFile"), document.getElementById("spillPhotoUrl"));
  }

  const now = new Date();
  const waktu = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;

  daftarSpill.unshift({ id: Date.now(), pengirim, tag, isi, foto, likes: 0, pinned: false, waktu });
  saveStorage(STORAGE_KEYS.spill, daftarSpill);

  document.getElementById("spillTextInput").value = "";
  if (document.getElementById("spillPhotoFile")) document.getElementById("spillPhotoFile").value = "";
  if (document.getElementById("spillPhotoUrl")) document.getElementById("spillPhotoUrl").value = "";
  renderSpill();
});

spillGridEl?.addEventListener("click", (e) => {
  const likeId = e.target.dataset.likeSpill;
  if (likeId) {
    const target = daftarSpill.find((s) => String(s.id) === String(likeId));
    if (target) {
      target.likes = (target.likes || 0) + 1;
      saveStorage(STORAGE_KEYS.spill, daftarSpill);
      renderSpill();
    }
    return;
  }
  const pinId = e.target.dataset.pinSpill;
  if (pinId && isAdminMode) {
    const target = daftarSpill.find((s) => String(s.id) === String(pinId));
    if (target) {
      target.pinned = !target.pinned;
      saveStorage(STORAGE_KEYS.spill, daftarSpill);
      renderSpill();
    }
    return;
  }
  const delId = e.target.dataset.delSpill;
  if (delId && isAdminMode) {
    daftarSpill = daftarSpill.filter((s) => String(s.id) !== String(delId));
    saveStorage(STORAGE_KEYS.spill, daftarSpill);
    renderSpill();
  }
});

// === FITUR / INFO TAMBAHAN DINAMIS ===
const customFeatureGridEl = document.getElementById("customFeatureGrid");
const emptyCustomMsgEl = document.getElementById("emptyCustomMsg");
const adminCustomBuilderEl = document.getElementById("adminCustomBuilder");

function renderCustomFeatures() {
  if (!customFeatureGridEl) return;
  if (adminCustomBuilderEl) adminCustomBuilderEl.style.display = isAdminMode ? "block" : "none";

  if (!daftarCustom.length) {
    customFeatureGridEl.innerHTML = "";
    if (emptyCustomMsgEl) emptyCustomMsgEl.style.display = "block";
    return;
  }
  if (emptyCustomMsgEl) emptyCustomMsgEl.style.display = "none";

  customFeatureGridEl.innerHTML = daftarCustom
    .map(
      (item) => `
      <article class="custom-card">
        <span class="day-pill">${item.kategori || "Info Kelas"}</span>
        <h3>${item.judul}</h3>
        ${item.foto ? `<img src="${item.foto}" alt="${item.judul}" class="custom-photo" />` : ""}
        <p>${item.deskripsi}</p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          ${item.linkUrl ? `<a href="${item.linkUrl}" target="_blank" rel="noopener noreferrer" class="btn-pj-wa">${item.linkLabel || "Buka Link"}</a>` : ""}
          ${isAdminMode ? `<button type="button" class="btn-delete-pj" data-del-custom="${item.id}">Hapus</button>` : ""}
        </div>
      </article>
    `
    )
    .join("");
}

document.getElementById("btnAddCustomFeature")?.addEventListener("click", async () => {
  if (!isAdminMode) return;
  const kategori = document.getElementById("customBadgeInput").value.trim() || "Fitur Kelas";
  const judul = document.getElementById("customTitleInput").value.trim();
  const linkLabel = document.getElementById("customLinkLabelInput").value.trim();
  const linkUrl = document.getElementById("customLinkUrlInput").value.trim();
  const deskripsi = document.getElementById("customDescInput").value.trim();
  if (!judul) {
    alert("Isi dulu judul fitur atau info barunya!");
    return;
  }

  const foto = await prosesUploadGambar(document.getElementById("customPhotoFile"), document.getElementById("customPhotoUrl"));
  daftarCustom.unshift({ id: Date.now(), kategori, judul, deskripsi, foto, linkLabel: linkLabel || "Lihat Detail", linkUrl });
  saveStorage(STORAGE_KEYS.custom, daftarCustom);

  ["customBadgeInput", "customTitleInput", "customLinkLabelInput", "customLinkUrlInput", "customDescInput", "customPhotoFile", "customPhotoUrl"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  renderCustomFeatures();
});

customFeatureGridEl?.addEventListener("click", (e) => {
  const delId = e.target.dataset.delCustom;
  if (delId && isAdminMode) {
    daftarCustom = daftarCustom.filter((c) => String(c.id) !== String(delId));
    saveStorage(STORAGE_KEYS.custom, daftarCustom);
    renderCustomFeatures();
  }
});

// === STRUKTUR PENGURUS & PJ ===
const coreOrgGridEl = document.getElementById("coreOrgGrid");
const pjGridEl = document.getElementById("pjGrid");
let strukturAdminPanel = null;
if (pjGridEl && pjGridEl.parentNode) {
  strukturAdminPanel = document.createElement("div");
  strukturAdminPanel.className = "admin-editor-panel";
  pjGridEl.parentNode.appendChild(strukturAdminPanel);
}

function renderStrukturDanPJ() {
  if (coreOrgGridEl) {
    coreOrgGridEl.innerHTML = pengurusInti
      .map((p) => `<div class="org-card"><span class="org-role">${p.jabatan}</span><h4>${p.nama}</h4></div>`)
      .join("");
  }

  if (pjGridEl) {
    pjGridEl.innerHTML = pjMatkul
      .map((pj) => {
        const bersih = formatNomorWA(pj.wa);
        const punyaNomor = bersih.length >= 9;
        const pesan = encodeURIComponent(`Assalamu'alaikum ${pj.nama}, izin bertanya terkait info mata kuliah ${pj.matkul} kelas PBA 2 Al-Ittihad.`);
        const waUrl = punyaNomor ? `https://wa.me/${bersih}?text=${pesan}` : "#";
        const aksi = punyaNomor
          ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pj-wa">Chat WA</a>
             <button type="button" class="btn-pj-copy" data-wa="${pj.wa}">Salin No.</button>`
          : `<span class="pj-wa-label" style="margin:0;">Belum ada nomor WA tersimpan</span>`;

        return `
          <div class="pj-card">
            <span class="pj-matkul">PJ • ${pj.matkul}</span>
            <div class="pj-name">${pj.nama}</div>
            <div class="pj-contact-box">
              <span class="pj-wa-label">Kontak WA: ${pj.wa || "-"}</span>
              <div class="pj-actions">${aksi}</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  if (!strukturAdminPanel) return;
  if (!isAdminMode) {
    strukturAdminPanel.style.display = "none";
    return;
  }

  strukturAdminPanel.style.display = "block";
  strukturAdminPanel.innerHTML = `
    <h4 style="color: var(--emerald-dark); margin-bottom: 0.65rem;">⚙️ Link Grup WA Kelas</h4>
    <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.25rem;">
      <input type="text" class="admin-input" id="adminWaGroupInput" value="${waGroupLink}" style="flex:1; min-width:240px;" />
      <button type="button" class="btn-save-pj" id="btnSaveWaGroup">Simpan Link WA</button>
    </div>

    <h4 style="color: var(--emerald-dark); margin-bottom: 0.65rem;">✏️ Edit Pengurus Inti</h4>
    ${pengurusInti
      .map(
        (p, i) => `
      <div class="admin-item-box">
        <div class="admin-item-grid">
          <input type="text" class="admin-input" id="org-jabatan-${i}" value="${p.jabatan}" />
          <input type="text" class="admin-input" id="org-nama-${i}" value="${p.nama}" />
        </div>
        <button type="button" class="btn-save-pj" data-save-org="${i}">Simpan Pengurus</button>
      </div>
    `
      )
      .join("")}

    <h4 style="color: var(--emerald-dark); margin: 1rem 0 0.65rem;">✏️ Edit PJ Matkul & Nomor WA</h4>
    ${pjMatkul
      .map(
        (pj, i) => `
      <div class="admin-item-box">
        <div class="admin-item-grid">
          <input type="text" class="admin-input" id="pj-matkul-${i}" value="${pj.matkul}" />
          <input type="text" class="admin-input" id="pj-nama-${i}" value="${pj.nama}" />
          <input type="text" class="admin-input" id="pj-wa-${i}" value="${pj.wa}" placeholder="08xxxxxxxxxx" />
        </div>
        <button type="button" class="btn-save-pj" data-save-pj="${i}">Simpan PJ</button>
      </div>
    `
      )
      .join("")}
  `;
}

pjGridEl?.addEventListener("click", (e) => {
  const btnCopy = e.target.closest(".btn-pj-copy");
  if (!btnCopy) return;
  const nomor = btnCopy.dataset.wa;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(nomor).catch(() => {});
  }
  const asli = btnCopy.textContent;
  btnCopy.textContent = "Tersalin!";
  setTimeout(() => (btnCopy.textContent = asli), 1400);
});

strukturAdminPanel?.addEventListener("click", (e) => {
  if (e.target.id === "btnSaveWaGroup") {
    waGroupLink = document.getElementById("adminWaGroupInput").value.trim() || WA_LINK_DEFAULT;
    localStorage.setItem(STORAGE_KEYS.waLink, waGroupLink);
    terapkanLinkWA();
    alert("Link Grup WA diperbarui!");
    return;
  }
  const orgIdx = e.target.dataset.saveOrg;
  if (orgIdx !== undefined) {
    const i = Number(orgIdx);
    pengurusInti[i] = { jabatan: document.getElementById(`org-jabatan-${i}`).value.trim(), nama: document.getElementById(`org-nama-${i}`).value.trim() };
    saveStorage(STORAGE_KEYS.pengurus, pengurusInti);
    renderStrukturDanPJ();
    alert("Pengurus tersimpan!");
    return;
  }
  const pjIdx = e.target.dataset.savePj;
  if (pjIdx !== undefined) {
    const i = Number(pjIdx);
    pjMatkul[i] = { matkul: document.getElementById(`pj-matkul-${i}`).value.trim(), nama: document.getElementById(`pj-nama-${i}`).value.trim(), wa: document.getElementById(`pj-wa-${i}`).value.trim() };
    saveStorage(STORAGE_KEYS.pj, pjMatkul);
    renderStrukturDanPJ();
    alert("Data PJ tersimpan!");
  }
});

// === DIREKTORI MAHASISWA ===
const studentGrid = document.getElementById("studentGrid");
const searchInput = document.getElementById("searchStudent");
const emptyMsg = document.getElementById("emptyStudentMsg");
let mhsAdminPanel = null;
if (studentGrid && studentGrid.parentNode) {
  mhsAdminPanel = document.createElement("div");
  mhsAdminPanel.className = "admin-editor-panel";
  studentGrid.parentNode.appendChild(mhsAdminPanel);
}

function renderMahasiswa() {
  if (studentGrid && searchInput) {
    const keyword = searchInput.value.toLowerCase().trim();
    const filtered = daftarMahasiswa.filter((mhs) => {
      const matchGender = activeGender === "Semua" || mhs.gender === activeGender;
      const matchKeyword = mhs.nama.toLowerCase().includes(keyword) || mhs.nim.includes(keyword);
      return matchGender && matchKeyword;
    });

    if (!filtered.length) {
      studentGrid.innerHTML = "";
      if (emptyMsg) emptyMsg.style.display = "block";
    } else {
      if (emptyMsg) emptyMsg.style.display = "none";
      studentGrid.innerHTML = filtered
        .map((mhs) => {
          const inisial = mhs.nama.trim().charAt(0).toUpperCase();
          const genderClass = mhs.gender === "Laki-laki" ? "male" : "female";
          return `
            <div class="student-card">
              <div class="avatar">${inisial}</div>
              <div class="student-info">
                <h4>${mhs.nama}</h4>
                <span class="student-nim">${mhs.nim}</span>
                <span class="gender-tag ${genderClass}">${mhs.gender}</span>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }
  renderMahasiswaAdmin();
}

function renderMahasiswaAdmin() {
  if (!mhsAdminPanel) return;
  if (!isAdminMode) {
    mhsAdminPanel.style.display = "none";
    return;
  }
  mhsAdminPanel.style.display = "block";
  mhsAdminPanel.innerHTML = `
    <h4 style="color: var(--emerald-dark); margin-bottom: 0.75rem;">✏️ Edit / Tambah / Hapus Mahasiswa (${daftarMahasiswa.length})</h4>
    ${daftarMahasiswa
      .map(
        (m, i) => `
      <div class="admin-item-box">
        <div class="admin-item-grid">
          <input type="text" class="admin-input" id="m-nama-${i}" value="${m.nama}" />
          <input type="text" class="admin-input" id="m-nim-${i}" value="${m.nim}" />
          <select class="admin-input" id="m-gender-${i}">
            <option value="Laki-laki" ${m.gender === "Laki-laki" ? "selected" : ""}>Laki-laki</option>
            <option value="Perempuan" ${m.gender === "Perempuan" ? "selected" : ""}>Perempuan</option>
          </select>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn-save-pj" data-save-mhs="${i}">Simpan</button>
          <button type="button" class="btn-delete-pj" data-del-mhs="${i}">Hapus</button>
        </div>
      </div>
    `
      )
      .join("")}
    <button type="button" class="btn-save-pj" id="btnTambahMhs">+ Tambah Mahasiswa</button>
  `;
}

mhsAdminPanel?.addEventListener("click", (e) => {
  const saveIdx = e.target.dataset.saveMhs;
  if (saveIdx !== undefined) {
    const i = Number(saveIdx);
    daftarMahasiswa[i] = { nama: document.getElementById(`m-nama-${i}`).value.trim(), nim: document.getElementById(`m-nim-${i}`).value.trim(), gender: document.getElementById(`m-gender-${i}`).value };
    saveStorage(STORAGE_KEYS.mahasiswa, daftarMahasiswa);
    renderMahasiswa();
    alert("Data mahasiswa tersimpan!");
    return;
  }
  const delIdx = e.target.dataset.delMhs;
  if (delIdx !== undefined) {
    daftarMahasiswa.splice(Number(delIdx), 1);
    saveStorage(STORAGE_KEYS.mahasiswa, daftarMahasiswa);
    renderMahasiswa();
    return;
  }
  if (e.target.id === "btnTambahMhs") {
    daftarMahasiswa.push({ nama: "MAHASISWA BARU", nim: "261000000000", gender: "Laki-laki" });
    saveStorage(STORAGE_KEYS.mahasiswa, daftarMahasiswa);
    renderMahasiswa();
  }
});

searchInput?.addEventListener("input", renderMahasiswa);
document.querySelectorAll("#genderFilters .gender-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector("#genderFilters .active")?.classList.remove("active");
    btn.classList.add("active");
    activeGender = btn.dataset.gender;
    renderMahasiswa();
  });
});

// === MODE ADMIN LOGIN & REFRESH ===
const navLinksEl = document.getElementById("navLinks");
const btnAdminNav = document.createElement("button");
btnAdminNav.type = "button";
btnAdminNav.className = "btn-admin-toggle";
btnAdminNav.textContent = "Mode Admin";
navLinksEl?.appendChild(btnAdminNav);

const modalBackdrop = document.createElement("div");
modalBackdrop.className = "admin-modal-backdrop";
modalBackdrop.innerHTML = `
  <div class="admin-modal-box">
    <h3>Masuk Mode Admin</h3>
    <p>Masukkan PIN admin untuk mengelola data kelas, spill, tugas, dan fitur tambahan.</p>
    <input type="password" id="adminPinInput" class="admin-pin-input" placeholder="Masukkan PIN admin..." />
    <div class="admin-modal-actions">
      <button type="button" class="btn-cancel-modal" id="btnCancelAdmin">Batal</button>
      <button type="button" class="btn-save-pj" id="btnConfirmAdmin">Masuk</button>
    </div>
  </div>
`;
document.body.appendChild(modalBackdrop);

const adminPinInput = document.getElementById("adminPinInput");

function refreshAllViews() {
  renderJadwal();
  renderTugas();
  renderSpill();
  renderCustomFeatures();
  renderStrukturDanPJ();
  renderMahasiswa();
}

function setAdminState(active) {
  isAdminMode = active;
  btnAdminNav.classList.toggle("active", active);
  btnAdminNav.textContent = active ? "Admin Aktif" : "Mode Admin";
  refreshAllViews();
}

btnAdminNav.addEventListener("click", () => {
  if (isAdminMode) {
    setAdminState(false);
  } else {
    adminPinInput.value = "";
    modalBackdrop.classList.add("show");
    adminPinInput.focus();
  }
});

document.getElementById("btnCancelAdmin").addEventListener("click", () => modalBackdrop.classList.remove("show"));
document.getElementById("btnConfirmAdmin").addEventListener("click", () => {
  if (adminPinInput.value === PIN_ADMIN) {
    modalBackdrop.classList.remove("show");
    setAdminState(true);
  } else {
    alert("PIN salah!");
    adminPinInput.focus();
  }
});
adminPinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btnConfirmAdmin").click();
});

// MOBILE MENU
document.getElementById("menuToggle")?.addEventListener("click", () => {
  navLinksEl?.classList.toggle("open");
});

// INISIALISASI
terapkanLinkWA();
updateStatusNotifUI();
updateJamLive();
refreshAllViews();

setInterval(() => {
  updateJamLive();
  renderJadwal();
  cekNotifikasiJadwal();
}, 1000);