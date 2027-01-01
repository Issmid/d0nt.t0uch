# d0nt.T0uch

Kasih tanda sebelum posting. Buat salinan PNG dengan watermark berulang, nama tersembunyi, dan pilihan batas resolusi 1600 piksel pada sisi terpanjang.

## Cara pakai

Buka index.html dari folder lengkap atau gunakan situs GitHub Pages. Pilih PNG, JPG, atau WebP, masukkan nama akun, atur opasitas, lalu simpan. Untuk memeriksa tanda tersembunyi, buka kembali PNG hasil ekspor. File animasi hanya menghasilkan satu gambar diam.

## Privasi dan batasan

Gambar diproses di browser. Pemeriksaan rilis opsional menghubungi API GitHub dan menyimpan versi terakhir serta preferensi di localStorage. GitHub menerima informasi koneksi seperti alamat IP. Gambar dan nama kreator tidak dikirim.

Nama tersimpan dalam bit terendah kanal biru pada 576 piksel opak pertama. Tanda dapat dibaca, diubah, atau hilang setelah pemrosesan ulang. Ini bukan bukti kepemilikan dan tidak memblokir pelatihan, peniruan gaya, edit, pembuatan video, atau penggunaan referensi oleh AI. Pemantau rilis hanya memeriksa alat yang terdaftar di sources.js.

## Kontribusi

Kirim ide melalui Issues atau baca [panduan kontribusi](CONTRIBUTING.md). Jalankan tes dengan Node.js 22 atau lebih baru menggunakan perintah berikut.

    node --test
    node --check app.js
    node --check sources.js

## Publikasi

Di Settings → Pages pilih GitHub Actions. Setelah tes berhasil, perubahan di main akan diterbitkan oleh .github/workflows/pages.yml. Pull request hanya menjalankan pengujian.
