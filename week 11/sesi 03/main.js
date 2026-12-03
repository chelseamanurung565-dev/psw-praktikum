const tombol = document.querySelector("#muat");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar");

async function muat() {
    console.log("Tombol diklik! Mulai memuat..."); 

    tombol.disabled = true;
    pesan.textContent = "Memuat data...";
    daftar.replaceChildren(); 

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); 

    try {
        console.log("Mencoba fetch data...");
        const r = await fetch("./data/kegiatan.json", { 
            signal: controller.signal 
        });
        
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json(); 
        
        console.log("Data berhasil didapat:", data);

        for (const k of data) {
            if (typeof k.judul !== "string") throw new Error("Judul tidak sesuai");
            const li = document.createElement("li");
            li.textContent = k.judul; 
            daftar.append(li);
        }
        
        pesan.textContent = data.length ? `${data.length} kegiatan dimuat` : "Belum ada kegiatan";

    } catch (error) {
        console.error("Terjadi Error:", error);
        
        if (error.name === "AbortError") {
            pesan.textContent = "Waktu tunggu habis. Coba lagi.";
        } else {
            pesan.textContent = "Data gagal dimuat. Coba lagi.";
        }
    } finally {
        clearTimeout(timer); 
        tombol.disabled = false; 
    }
}
tombol.addEventListener("click", muat);