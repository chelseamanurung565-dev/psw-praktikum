Nama: Chelsea Rahel Manurung
NIM:41426029
Prodi: D4 TRPL

3. FIXTURE STABIL
- Tindakan: Saya membuat file data/kegiatan.json yang berisi data HTML dan CSS, lalu menjalankan server lokal (Live Server). Setelah itu, saya membuka alamat http://127.0.0.1:5500/data/kegiatan.json secara langsung di browser.
- Hasil Nyata: File JSON berhasil terbuka dan menampilkan teks datanya di browser. Dari sini saya tahu bahwa server lokal saya sudah berjalan dengan baik, dan file datanya bisa diakses lewat internet lokal (HTTP) tanpa ada masalah.

4. HTML STATUS DAN DAFTAR
- Tindakan: Saya menambahkan tiga elemen utama ke dalam file index.html, yaitu tombol muat (<button id="muat">), tempat pesan (<p id="pesan">), dan daftar (<ul id="daftar">). Saya juga mengatur tampilannya menggunakan CSS (seperti max-width dan margin auto) agar web-nya rapi di tengah layar.
- Hasil Nyata: Tampilan web berhasil muncul dengan benar, dan tombol "Muat kegiatan" sudah terlihat. Saat saya cek pakai DevTools (tab Elements), ketiga elemen yang saya buat tadi sudah masuk ke dalam halaman web. Artinya, elemen-elemen ini sudah siap menerima data dari JavaScript nanti.

5. FETCH DENGAN ASYNC
- Tindakan: Saya sengaja mengubah alamat file di dalam fungsi fetch menjadi ./data/hilang.json`untuk menguji penanganan error, lalu mengklik tombol "Muat kegiatan".
- Hasil Nyata: Sesuai dugaan, web tidak mengalami crash. Sebaliknya, aplikasi berhasil menangkap error tersebut dan menampilkan pesan **"Gagal memuat"** di layar. Saat saya periksa melalui tab Network di DevTools, request tersebut berstatus merah (404 Not Found), dan Console mencatat Error: HTTP 404. Ini membuktikan bahwa pengecekan.

6. VALIDASI DAN RENDER
- Tindakan: Saya melakukan dua pengujian. Pertama, saya mengubah format kegiatan.json dari array menjadi object tunggal. Kedua, saya memasukkan tag HTML <b>HTML</b> pada salah satu judul data.
- Hasil Nyata:
    1. Saat JSON berbentuk object, aplikasi menolak data tersebut dan menampilkan pesan "Gagal memuat" dengan error Data harus array di console. Ini membuktikan fungsi validasi Array.isArray() bekerja.
    2. Saat judul berisi tag <b>, teks yang tampil di layar adalah teks literal <b>HTML</b> (tidak tercetak tebal). Ini membuktikan penggunaan textContent berhasil mencegah eksekusi kode HTML (mencegah XSS)

7. LATIHAN MANDIRI DAN MATRIKS UJI
- Kasus Normal
Tindakan: Mengklik tombol "Muat kegiatan" saat file data/kegiatan.json berisi data valid (HTML dan CSS).
Hasil aktual: Dua item data berhasil ditampilkan dengan benar di layar.

- Kasus Batas (Data Kosong)
Tindakan: Mengubah isi file data/kegiatan.json menjadi array kosong [], lalu mengklik tombol "Muat kegiatan".
Hasil aktual: Layar tidak menampilkan list apa pun (kosong). Tidak ada pesan error di console karena array kosong tetap dianggap valid oleh sistem.

- Kasus Gagal (HTTP Error 404)
Tindakan: Mengubah alamat fetch menjadi file yang tidak ada (./data/hilang.json), lalu mengklik tombol "Muat kegiatan".
Hasil aktual: Web tidak crash. Muncul pesan "Gagal memuat" di layar, dan di Console muncul Error: HTTP 404. Tab Network menunjukkan status merah 404.

8. AI USE STATEMENT
Saya menggunakan AI (DeepSeek) untuk membantu mengeksplorasi hal teknis yang belum saya pahami, seperti mencari penyebab error ReferenceError pada kode JavaScript saya dan memahami konsep keamanan textContent untuk mencegah XSS, dan hal hal yang belum saya ketahui yang ada di code nya.