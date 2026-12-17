// Halaman hanya bisa dibuka setelah login
const namaUser = sessionStorage.getItem("login");
if (!namaUser) {
    window.location.href = "index.html";
}

document.getElementById("sapaan").textContent = `Halo ${namaUser}, selamat datang!`;

document.getElementById("keluar").addEventListener("click", function () {
    sessionStorage.removeItem("login");
    window.location.href = "index.html";
});

// ===== DATA (ubah bagian ini) =====
const nilai = [
    { judul: "Disiplin", isi: "Mengatur waktu dengan baik dan menyelesaikan setiap tugas sesuai tenggat." },
    { judul: "Jujur", isi: "Mengerjakan tugas secara bertanggung jawab dan terbuka tentang hal yang masih saya pelajari." },
    { judul: "Kerja Sama", isi: "Aktif berkontribusi dalam tim, menghargai pendapat, dan saling membantu mencapai tujuan." }
];

const pengalaman = [
    { posisi: "Web Nilai Mahasiswa", tempat: "Cyber Security", waktu: "Desember 2026", isi: "Membuat sebuah web sistem penilaian mahasiswa dengan membagi hak akses." },
    { posisi: "Web Rekap belanja Bulanan", tempat: "AI Cloud Computing", waktu: "Desember 2026", isi: "Membuat sebuah web yang merekap pengeluaran/belanja bulanan dari foto struk belanja" }
];

// level = angka 0 sampai 100, sesuaikan dengan kemampuanmu
const keahlian = [
    { nama: "HTML", level: 65 },
    { nama: "CSS", level: 65 },
    { nama: "JavaScript", level: 50 },
    { nama: "phyton", level: 50 }
];

// ===== TAMPILKAN DATA =====
document.getElementById("daftar-nilai").innerHTML = nilai.map(n =>
    `<div class="kartu"><h3>${n.judul}</h3><p>${n.isi}</p></div>`
).join("");

document.getElementById("daftar-pengalaman").innerHTML = pengalaman.map(p =>
    `<div class="kartu riwayat">
        <h3>${p.posisi}</h3>
        <p><strong>${p.tempat}</strong> · ${p.waktu}</p>
        <p>${p.isi}</p>
    </div>`
).join("");

document.getElementById("daftar-keahlian").innerHTML = keahlian.map(k =>
    `<div class="skill">
        <p><span>${k.nama}</span><span>${k.level}%</span></p>
        <div class="bar"><div style="width: ${k.level}%"></div></div>
    </div>`
).join("");