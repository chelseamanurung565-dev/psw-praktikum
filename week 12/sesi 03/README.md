Nama: Chelsea Rahel Manurung
NIM: 41426029
Prodi: D4 TRPL

3. REGRESI DENGAN DEBUGGER
- Tindakan: Menguji fungsi Tambah, Update (Edit), dan Hapus data peserta. Saya juga mencoba memasukkan nama yang hanya berisi spasi dan menguji kondisi saat data kosong (array kosong).

- Hasil Nyata:
 ~Fungsi CRUD berjalan dengan baik. 
 ~Saat saya memasukkan spasi saja, data ditolak dan muncul pesan "Nama harus diisi". Hal ini karena kode memakai .trim().
 ~Alur perubahan state (dari form ke tabel dan ke Local Storage) berjalan sesuai harapan

 4. KEAMANAN DAN AKSESIBILITAS
 - Tindakan: 
 ~Keamanan: Memasukkan teks <b>Rina</b> pada form nama untuk menguji celah XSS (Cross-Site Scripting).
 ~Aksesibilitas: Menguji navigasi form menggunakan tombol Tab dan Enter di keyboard, bukan mouse.

- Hasil Nyata: 
 ~Teks <b>Rina</b> tampil sebagai teks biasa (literal), bukan menjadi huruf tebal. Ini membuktikan kode sudah aman karena menggunakan textContent (bukan innerHTML).
 ~Navigasi keyboard berjalan lancar. Fokus berpindah dari input nama ke tombol simpan, dan bisa ditekan dengan Enter

 5. BASELINE KUALITAS
- Tindakan:Menjalankan audit performa (Lighthouse) atau memeriksa Network untuk melihat efisiensi pemuatan halaman.

- Hasil Nyata:
~Halaman dimuat dengan sangat ringan karena tidak menggunakan framework besar atau aset gambar yang berat.
 ~File index.html dan main.js termuat dengan cepat (status 304 / dari cache).

 6. KESIAPAN DEPLOYMENT
- Tindakan:
 ~Memeriksa *path* (lokasi file) dan kapitalisasi huruf di index.html agar tidak error 404 saat di-hosting.
 ~Memeriksa tab Network di DevTools.
 ~Mencatat perbedaan origin storage.

- Hasil Nyata:
 ~Semua aset (main.js, style.css) sudah menggunakan *path* relatif (./) dan berhasil dimuat (status 200/304, tidak ada 404).
 ~Aplikasi belum di-publish ke hosting berbayar/gratis karena menunggu instruksi dosen, namun secara lokal (localhost) situs sudah siap.
 ~Catatan Storage Origin: Saya menyadari bahwa localStorage terikat pada origin (alamat web). Data yang saya simpan di http://127.0.0.1:5501 (saat latihan) tidak akan muncul jika nanti web ini di-upload ke https://namadomain.com. Pengguna di hosting nanti akan mulai dengan data yang kosong.
 ~Saya tidak menggunakan data pribadi asli. Data yang diuji hanya nama fiktif (seperti "momoyo").

 7. LATIHAN MANDIRI DAN MATRIKS UJI
- Kasus Normal
 ~Tindakan: Saya memasukkan nama fiktif "Budi" ke dalam form, lalu menekan tombol "Simpan nama".
 ~Hasil Aktual: Data "Budi" langsung muncul di daftar layar. Saat saya cek di DevTools (tab Application -> Local Storage), data berhasil tersimpan dengan format [{"id":1,"nama":"Budi"}].

- Kasus Batas
 ~Tindakan: Saya sengaja memasukkan 3 karakter spasi kosong (" ") ke dalam form nama, lalu menekan tombol "Simpan nama".
 ~Hasil Aktual: Sistem menolak input tersebut. Layar menampilkan pesan "Nama harus diisi" dan tidak ada data baru yang masuk ke Local Storage. Ini membuktikan fungsi .trim() pada kode berjalan dengan baik untuk mencegah data kosong

- Kasus Gagal
 ~Tindakan: Saya membuka DevTools, masuk ke tab Application, dan mengubah isi Local Storage secara manual menjadi teks JSON yang rusak (tidak valid) yaitu rusak. Setelah itu, saya me-refresh (F5) halaman web.
 ~Hasil Aktual: Halaman web tidak menjadi blank (layar putih). Sebaliknya, layar menampilkan pesan peringatan "Data lokal bermasalah...". Saat saya buka tab Console, muncul pesan error berwarna merah SyntaxError. Aplikasi juga memblokir fungsi simpan agar data yang rusak tadi tidak tertimpa.

8. AI USE STATEMENT
saya menggunakan AI yaitu (Deepseek) dalam membantu saya memahami setiap fungsi fungsi yang belum pernah saya ketahui dan bagaimana cara kerjanya apalagi terutama di bagian main js nya menurut saya udah kompleks. dan dengan menggunakan AI saya bisa menyelesaikan tugas ini sampai selesai.