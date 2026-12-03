const daftar = document.querySelector("#daftar");
const pesan = document.querySelector("#pesan");
const form = document.querySelector("#form-peserta");

const KEY = "pswi.peserta.v1";
let peserta = []; 

try {
    const raw = localStorage.getItem(KEY);
    if (raw != null) {
        const data = JSON.parse(raw);
        if (!Array.isArray(data) || !data.every(p =>
            Number.isInteger(p.id) && p.id > 0 && typeof p.nama === "string"
        )) {
            throw new Error("Data peserta tidak sesuai");
        }
        peserta = data;
    }
} catch (error) {
    peserta = [];
    pesan.textContent = "Data lokal bermasalah. Periksa/reset key latihan.";
}

function simpan() {
    try {
        localStorage.setItem(KEY, JSON.stringify(peserta));
    } catch (error) {
        pesan.textContent = "Gagal menyimpan data: " + error.message;
        console.error("Gagal simpan ke localStorage:", error);
    }
}

function render() {
    daftar.replaceChildren();

    for (const p of peserta) {
        const li = document.createElement("li");

        const nama = document.createElement("span");
        nama.textContent = p.nama;

        const btnUbah = document.createElement("button");
        btnUbah.type = "button";
        btnUbah.textContent = "Ubah";
        btnUbah.dataset.id = String(p.id);
        btnUbah.className = "btn-ubah";

        const btnHapus = document.createElement("button");
        btnHapus.type = "button";
        btnHapus.textContent = "Hapus";
        btnHapus.dataset.id = String(p.id);

        li.append(nama, btnUbah, btnHapus);
        daftar.append(li);
    }

    if (!pesan.textContent.includes("bermasalah") && !pesan.textContent.includes("Gagal menyimpan")) {
        pesan.textContent = peserta.length ? "" : "Belum ada peserta";
    }
}

function ubahNama(id, nama) {
    const bersih = nama.trim(); 
    if (!bersih) return false;
    peserta = peserta.map(p => p.id === id ? { ...p, nama: bersih } : p);
    simpan(); 
    render(); 
    return true;
}

// CUKUP SATU DEKLARASI BERIKUTNYA
let berikutnya = Math.max(0, ...peserta.map(p => p.id)) + 1;

form.addEventListener("submit", event => {
    event.preventDefault();
    const nama = String(new FormData(form).get("nama") ?? "").trim();

    if (!nama) {
        pesan.textContent = "Nama harus diisi";
        return;
    }

    peserta.push({ id: berikutnya++, nama });

    simpan();
    render();
    form.reset();
});

daftar.addEventListener("click", event => {
    // Handler untuk Hapus
    const btnHapus = event.target.closest("button[data-id]:not(.btn-ubah)");
    if (btnHapus) {
        const id = Number(btnHapus.dataset.id);
        peserta = peserta.filter(p => p.id !== id);
        simpan();
        render();
    }

    // Handler untuk Ubah
    const btnUbah = event.target.closest(".btn-ubah");
    if (btnUbah) {
        const id = Number(btnUbah.dataset.id);
        const pesertaLama = peserta.find(p => p.id === id);
        const namaBaru = prompt("Masukkan nama baru:", pesertaLama.nama);
        
        if (namaBaru !== null) {
            ubahNama(id, namaBaru);
        }
    }
});

render();