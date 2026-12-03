Nama: Chelsea Rahel Manurung
NIM: 41426029
Prodi: D4 TRPL

3. MENYIAPKAN STATE
- Tindakan: disini saya menambahkan key khusus yaitu "pswi.peserta.v1" pada main js dan saya menambahkan data fiktif yaitu "telleng"
- Hasil nyata: setelah saya membuat key khusus maka saya mnegeceknya di devrools pada aplication lalu saya membukanya di local storage, maka akan menghasilkan tabel yang berupa value yang isinya "pswi.peserta.v1" dan value yang isinya id nya ada 3 dan namanya rina, budi, telleng.

4. MEMBACA DAN MEMVALIDASI
- Tindakan: disini saya menjalankan "localStorage.clear()" di console dan setelah itu saya menambahkan data nama yaitu "momoyo"
- Hasil nyata: setelah saya menjalankan "localStorage.clear()" maka kedua data nama tersebut akan hilang/bersih dan saya menambah data nama yaitu "momoyo" yang akan muncul di layar.

5. ID DAN UPDATE
- Tindakan: disini saya menambahkan fungsi ubah nama di dalam fungsi render dan saya menambah data nama yang baru
- Hasil nyata: setelah saya menambahkan fungsi ubah nama maka saya bisa mengubah namanya. adapun caranya adalah saya menekan tombol ubah dan akan muncul kotak dialog untuk mengisi nama yang baru dan saya akan menekan tombol OK maka nama akan berubah.

6. RUSAK DAN RESET TERARAH
- Tindakan: disini saya membuat di consol "localStorage.setItem("pswi.peserta.v1", "bukan-json");" untuk data bermasalah dan "localStorage.removeItem("pswi.peserta.v1");" untuk belum ada peserta
- Hasil nyata: setelah saya mengetik "localStorage.setItem("pswi.peserta.v1", "bukan-json");" maka di layar akan muncul "data lokal bermasalah. periksa/reset key latihan." dan untuk percobaa kedua saya mengetik di console "localStorage.removeItem("pswi.peserta.v1");" maka di layar akan muncul "belum ada peserta"

7. LATIHAN MANDIRI DAN MATRIKS UJI
- Kasus Normal
~ Input/Kondisi: Mengisi nama "Andi" pada form.
~ Tindakan: saya mengklik tombol "Tambah", lalu reload halaman (F5).
~ Hasil Aktual: Data "Andi" berhasil ditambahkan, muncul di layar, dan tetap ada setelah halaman di-reload. Data juga tersimpan di Local Storage.

- Kasus Batas
~ Input/Kondisi: Mengisi kolom nama dengan spasi kosong ("   ").
~ Tindakan: Saya mengklik tombol "Tambah".
~ Hasil Aktual:Data ditolak masuk. Muncul pesan peringatan "Nama harus diisi" pada layar.

- Kasus Gagal 
~ Input/Kondisi: Mengubah isi Local Storage key "pswi.peserta.v1"  menjadi string "bukan-json".
~ Tindakan: Reload halaman (F5).
~ Hasil Aktual: Aplikasi tidak crash/layar putih. Blok "try/catch" berhasil menangkap error dan menampilkan pesan "Data lokal bermasalah. Periksa/reset key latihan." di layar.

8. AI USE STATEMENT
saya menggunakan AI yaitu (Deepseek) dalam membantu saya memahami setiap fungsi fungsi yang belum pernah saya ketahui dan bagaimana cara kerjanya apalagi terutama di bagian main js nya menurut saya udah kompleks. dan dengan menggunakan AI saya bisa menyelesaikan tugas ini sampai selesai. 

