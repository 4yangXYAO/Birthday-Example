# Program Ucapan Ulang Tahun

Program web interaktif dengan desain pixel art untuk ucapan ulang tahun yang spesial.

## Fitur

- ✨ Background langit malam dengan efek pixel
- 📱 Tablet pixel dengan casing berbentuk kucing (merah muda lucu)
- 🎵 Musik player dengan pop-up ala Spotify
- 🌸 Animasi bunga dandelion pixel
- 🖼️ Slider 5 gambar dengan text yang dapat diubah
- 💝 Text romantis dengan transisi halus
- 🎁 Animasi akhir pixel art laki-laki memberi bunga

## Cara Menggunakan

1. **Tambahkan Musik:**
   - Ganti file `assets/music.mp3` dengan musik pilihan Anda
   - Format yang didukung: MP3, OGG, WAV
   - Jika ingin menggunakan format lain, edit tag `<audio>` di `index.html`

2. **Ganti Gambar di Slider:**
   - Edit file `index.html`
   - Cari section `<div class="slide">`
   - Ganti `<div class="slide-image-placeholder">` dengan tag `<img>` atau ganti background gradient dengan URL gambar Anda
   - Contoh:
   ```html
   <img src="assets/image1.jpg" alt="Gambar 1" class="slide-image">
   ```
   - Atau gunakan background image:
   ```html
   <div class="slide-image-placeholder" style="background-image: url('assets/image1.jpg'); background-size: cover;"></div>
   ```

3. **Edit Text:**
   - **Text di Slider:** Edit text dalam `<div class="slide-text">` di `index.html`
   - **Text Romantis:** Edit text dalam `<div class="romantic-text">` di `index.html`
   - Anda bisa menambah atau mengurangi paragraf sesuai kebutuhan

4. **Menjalankan Program:**
   - Buka file `index.html` di web browser modern (Chrome, Firefox, Edge)
   - Klik tombol power (bulat) di tablet untuk memulai
   - Ikuti alur animasi dengan menekan tombol "Next"

## Struktur File

```
.
├── index.html          # File HTML utama
├── style.css          # Styling dan animasi
├── script.js          # Logika interaksi dan animasi
├── assets/            # Folder untuk assets
│   └── music.mp3      # File musik (ganti dengan musik Anda)
└── README.md          # File ini
```

## Kustomisasi

### Mengubah Warna Tablet/Casing
Edit di `style.css`:
- Warna casing kucing: `background: #ff69b4` (line ~47)
- Warna tombol: `background: #ff69b4` (line ~287)

### Mengubah Text di Setiap Slide
Edit di `index.html` pada section slider (sekitar line 60-85)

### Menambah/Mengurangi Jumlah Slide
1. Tambah/kurangi elemen `<div class="slide">` di HTML
2. Update width di `.slider-wrapper` CSS: `width: (jumlah_slide * 20)%;`
3. Update jumlah indicators di `script.js` function `createSliderIndicators()`

## Catatan

- Pastikan file musik berada di folder `assets/` dengan nama `music.mp3`
- Gambar bisa diletakkan di folder `assets/` atau menggunakan URL eksternal
- Semua text dan gambar dapat diganti sesuai kebutuhan Anda
- Program ini menggunakan pixel art style, jadi image-rendering diatur ke pixelated

## Browser Support

Program ini bekerja di browser modern yang mendukung:
- HTML5 Canvas
- CSS3 Animations
- JavaScript ES6+
- Audio API

## Tips

- Gunakan gambar dengan resolusi yang cukup untuk kualitas yang baik
- Format musik MP3 direkomendasikan untuk kompatibilitas terbaik
- Text romantis bisa ditambahkan lebih banyak paragraf dengan menambah tag `<p>`

---

**Selamat Ulang Tahun! 🎉🎂🎈**

