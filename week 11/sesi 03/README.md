Nama: Chelsea Rahel Manurung
NIM: 41426029
Prodi: D4 TRPL 

3. LOADING DAN FINALLY
- Tindakan: Mengaktifkan Slow 3G di tab Network DevTools, lalu mengklik tombol "Muat kegiatan". Mengamati perubahan teks dan status tombol.
- Hasil: Saat loading, muncul teks "Memuat data..." dan tombol menjadi disabled (tidak bisa diklik). Setelah data berhasil dimuat, teks berubah menjadi "2 kegiatan dimuat" dan tombol kembali aktif. Hal ini membuktikan blok finally berjalan dengan baik dan mencegah request ganda.

4. EMPTY DAN PESAN SUKSES
Tindakan: Saya mengosongkan isi file kegiatan.json menjadi [], lalu mengklik tombol "Muat kegiatan".
Hasil: Teks di layar berubah menjadi "Belum ada kegiatan". Tidak ada pesan error di Console karena data kosong berhasil ditangani dengan kondisi data.length. Tombol kembali aktif setelah selesai.

5. TIMEOUT DENGAN ABORT
- Tindakan: Saya menambahkan AbortController dan setTimeout (diubah sementara menjadi 500ms untuk pengujian), lalu mengklik tombol saat jaringan diatur ke Slow 3G.
Hasil: Permintaan berhasil dibatalkan secara paksa setelah waktu habis. Muncul pesan "Waktu tunggu habis. Coba lagi." di layar, dan Console menampilkan AbortError. Tombol kembali aktif berkat blok finally.

6. MATRIKS KEGAGALAN
- Tindakan:
Saya membuat beberapa file fixture tiruan (rusak.json dan salah-bentuk.json) di folder data/. Lalu saya menguji 4 skenario kegagalan dengan cara mengubah URL fetch di main.js secara bergantian, serta memutus koneksi internet (mode Offline) di tab Network DevTools.

- Hasil:
~ Uji 404: Saat saya memanggil file yang tidak ada (tidak-ada.json), halaman menampilkan pesan "Data gagal dimuat. Coba lagi." dan Console menampilkan error HTTP 404.
~ Uji JSON Rusak: Saat memanggil rusak.json, halaman menampilkan pesan gagal dan Console menampilkan error SyntaxError.
~ ji Salah Bentuk: Saat memanggil salah-bentuk.json (yang formatnya objek, bukan array), halaman menampilkan pesan gagal dan Console menampilkan error validasi Data harus array.
~Uji Offline: Saat mode Offline dicentang di DevTools dan tombol diklik, halaman menampilkan pesan gagal dan Console menampilkan error TypeError: Failed to fetch.

7. LATIHAN MANDIRI DAN MATRIKS UJI
- Kasus Normal
Tindakan: Membuka halaman dengan jaringan normal, lalu mengklik tombol "Muat kegiatan".
Hasil aktual: Data berhasil dimuat dan muncul di layar. Teks berubah menjadi "2 kegiatan dimuat". Tidak ada error di Console.

-  Kasus Batas
Tindakan: Mengklik tombol "Muat kegiatan".
Hasil aktual: Halaman menampilkan teks "Belum ada kegiatan". Ini membuktikan bahwa data kosong tidak dianggap sebagai error, melainkan kondisi empty yang ditangani dengan baik.

- Kasus Gagal
Tindakan: Mengklik tombol "Muat kegiatan" pada masing-masing kondisi.
Hasil aktual:
~Saat lambat, muncul teks "Memuat data..." dan tombol mati sementara.
~Saat 404, JSON rusak, atau offline, muncul pesan "Data gagal dimuat. Coba lagi." atau "Waktu tunggu habis" (untuk timeout).
~Di semua kondisi gagal, Console menampilkan pesan error yang sesuai, dan tombol selalu kembali aktif setelahnya.

8. AI USE STATEMENT
Saya menggunakan AI (DeepSeek) untuk membantu mengeksplorasi hal teknis yang belum saya pahami, seperti mencari penyebab error ReferenceError pada kode JavaScript saya dan memahami konsep keamanan textContent untuk mencegah XSS, dan hal hal yang belum saya ketahui yang ada di code nya.