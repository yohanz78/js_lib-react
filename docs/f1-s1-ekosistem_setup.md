# Sesi 1: Ekosistem & Langkah Pertama

## Bagian 1: Mengenal Ekosistem Modern (Mengapa Vite?)

Dulu, standar industri untuk membuat aplikasi React adalah menggunakan alat bernama `create-react-app` (CRA). Namun, saat ini CRA sudah usang (_deprecated_) karena proses _build_-nya yang lambat.

Sekarang, industri beralih ke **Vite** (dibaca: _"Veet"_). Vite adalah _build tool_ modern yang memanfaatkan fitur _Native ES Modules_ di browser. Keunggulannya:

- **Super Cepat:** Proses _startup_ server lokal dan _hot reload_ (memperbarui tampilan saat kode diubah) terjadi hampir instan, tidak peduli seberapa besar aplikasinya.
- **Ringan:** Tidak membawa banyak _file_ sampah yang tidak diperlukan di awal.

---

## Bagian 2: Langkah demi Langkah Setup Project

Pastikan kamu sudah menginstal Node.js di komputermu. Buka terminal atau command prompt, lalu ikuti langkah berikut:

1. **Jalankan Perintah Pembuatan:**
   Ketik perintah ini untuk membuat _project_ baru bernama `belajar-react`:

```bash
npm create vite@latest belajar-react -- --template react

```

2. **Masuk ke Folder Project:**

```bash
cd belajar-react

```

3. **Install Dependencies:**
   Vite tidak langsung mengunduh library React saat inisialisasi agar prosesnya cepat. Kita harus mengunduhnya secara manual sekarang:

```bash
npm install

```

4. **Jalankan Server Lokal:**

```bash
npm run dev

```

Terminal akan memberikan URL lokal (biasanya `http://localhost:5173`). Buka URL tersebut di browsermu. Kamu akan melihat halaman _boilerplate_ bawaan Vite.

---

## Bagian 3: Bedah Struktur Folder & Alur Kerja React

Buka folder `belajar-react` menggunakan kode editor (seperti VS Code). Mari kita bedah tiga file paling krusial yang mengatur bagaimana aplikasi ini dirender ke browser:

1. **`index.html` (Ada di root folder)**
   Jika kamu buka file ini, isinya hanyalah HTML biasa. Namun, perhatikan bagian `<body>`. Hanya ada dua hal penting:
    - `<div id="root"></div>`: Ini adalah "kanvas kosong" kita. Seluruh aplikasi React kita akan dimasukkan ke dalam `div` ini.
    - `<script type="module" src="/src/main.jsx"></script>`: File yang menghubungkan HTML dengan React.

2. **`src/main.jsx` (Pintu Masuk React)**
   File ini bertindak sebagai jembatan. Di sini React mengambil `div` dengan `id="root"` dari `index.html` dan menggunakan fungsi `createRoot()` untuk menyuntikkan komponen `<App />` ke dalamnya.
3. **`src/App.jsx` (Komponen Utama)**
   Ini adalah tempat di mana tampilan website dibuat. Apa pun yang kamu tulis dan kembalikan (_return_) di dalam file ini akan muncul di layar browser.

---

## 🛠️ Latihan Praktis: Membersihkan Boilerplate & Eksperimen JSX

Sekarang, mari kita bersihkan file bawaan agar kamu bisa memahami cara menulis dari nol.

1. Buka file `src/App.jsx`.
2. Hapus seluruh isinya, lalu ganti dengan kode super sederhana ini:

```jsx
import React from "react";

function App() {
    // Tempat menulis logika JavaScript biasa
    const nama = "Developer";
    const tahunSekarang = new Date().getFullYear();

    // Tempat mengembalikan tampilan (JSX)
    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h1>Halo, saya {nama}!</h1>
            <p>Sedang belajar React di tahun {tahunSekarang}.</p>
            <hr />
            <p>Selamat datang di Sesi 1.</p>
        </div>
    );
}

export default App;
```

3. Simpan file tersebut (`Ctrl + S` atau `Cmd + S`) dan lihat browsermu. Tampilannya akan langsung berubah otomatis tanpa perlu kamu _refresh_.

## 🧠 Aturan Penting JSX yang Wajib Diingat:

- **Satu Elemen Induk:** JSX harus dibungkus dalam satu tag utama (misal `<div>` atau tag kosong `<> </>` yang disebut _Fragment_). Kamu tidak bisa mengembalikan dua tag `<h1>` sejajar tanpa pembungkus.
- **Gunakan `className`:** Karena `class` adalah kata kunci bawaan di JavaScript, untuk memberikan kelas CSS di JSX kita wajib menggunakan `className`.
- **Kurung Kurawal `{}`:** Digunakan untuk menyelipkan variabel atau logika JavaScript (seperti variabel `nama` dan fungsi `new Date()`) langsung di dalam struktur HTML.

---

## Tugas Mandiri Sesi 1: Modifikasi JSX

**Tugas Mandiri untuk Menutup Sesi 1:**
Cobalah modifikasi file `src/App.jsx` di atas. Tambahkan sebuah list (`<ul>` dan `<li>`) yang berisi 3 alasan mengapa kamu ingin belajar React, lalu gunakan kurung kurawal `{}` untuk menampilkan hasil matematika sederhana (misal: `5 + 5 = {5 + 5}`).

**Jawaban Tugas Mandiri Sesi 1**

```jsx
import { useState } from 'react'
import './App.css'

function App() {
  // Tempat menulis logika JavaScript biasa
  const nama = "Developer"
  const tahunSekarang = new Date().getFullYear()
  const alasan = [
    "React membuat pengembangan UI lebih mudah dan efisien",
    "Popular dengan prinsip Modern Web Development",
    "Aplikasi web menjadi lebih interaktif dan responsif"
  ]

  // Tempat mengembalikan tampilan (JSX)
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Halo, saya {nama}!</h1>
      <p>Sedang belajar React di tahun {tahunSekarang}.</p>
      
      <hr />
      
      <h2>Sesi 1: Ekosistem dan Setup</h2>
      <hr />
      <h3>Alasan belajar react:</h3>
      <ul>
        {alasan.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App

``` 

### 🔍 Bedah Kode (Apa yang Sudah Bagus?)

1. **Penggunaan `.map()` untuk List:** Alih-alih menulis elemen `<li>` secara manual satu per satu, kamu menyimpan datanya dalam *array* `alasan` dan melakukan *looping*. Ini adalah **cara paling tepat dan efisien** di React untuk menangani data yang berulang.
2. **Penggunaan Prop `key`:** Kamu menambahkan `key={index}`. Di React, setiap elemen yang dihasilkan dari proses *looping* wajib memiliki `key` unik. Ini membantu Virtual DOM milik React untuk mengenali item mana yang berubah, ditambah, atau dihapus tanpa harus merender ulang seluruh *list*.
3. **Kerapian Struktur:** Pembagian antara area "logika" dan area "tampilan (JSX)" sudah sangat rapi.

### 🛠️ Area Optimasi & Best Practices (Bagaimana agar lebih efisien?)

Meskipun kodemu sudah berjalan, ada beberapa penyesuaian kecil agar kode ini mencapai standar *Clean Code* dan performa yang lebih baik:

1. **Hapus *Import* yang Tidak Digunakan:**
Di baris paling atas, kamu menulis `import { useState } from 'react'`. Namun, fungsi `useState` sama sekali tidak dipakai di dalam kodemu. Di dunia nyata, membiarkan *import* yang tidak terpakai (biasa disebut *dead code*) dapat menambah ukuran *file* akhir aplikasi (meskipun kecil) dan membuat kode terlihat kurang rapi.
2. **Pindahkan Data Statis ke Luar Komponen:**
Variabel `alasan` berisi *array* statis (datanya tetap dan tidak bergantung pada interaksi *user*). Jika kamu menaruhnya di **dalam** fungsi `App()`, *array* tersebut akan dibuat ulang di memori komputer setiap kali komponen `App` melakukan *re-render*.
* **Solusi Efisien:** Pindahkan deklarasi `alasan` ke **luar** dan di **atas** fungsi `App()`. Dengan begitu, *array* hanya dibuat satu kali saat *file* pertama kali dimuat.


3. **Instruksi yang Terlewat:**
Kamu lupa menambahkan satu instruksi dari tugas mandiri sebelumnya: menampilkan hasil perhitungan matematika sederhana menggunakan kurung kurawal `{}`.

---

### ✨ Kode yang Disempurnakan

Berikut adalah versi kode yang sudah dioptimasi berdasarkan catatan di atas:

```jsx
import './App.css'

// 1. Pindahkan data statis ke luar komponen agar lebih efisien (tidak dibuat ulang saat re-render)
const alasan = [
  "React membuat pengembangan UI lebih mudah dan efisien",
  "Popular dengan prinsip Modern Web Development",
  "Aplikasi web menjadi lebih interaktif dan responsif"
]

function App() {
  // Tempat menulis logika JavaScript dinamis
  const nama = "Developer"
  const tahunSekarang = new Date().getFullYear()

  // Tempat mengembalikan tampilan (JSX)
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Halo, saya {nama}!</h1>
      <p>Sedang belajar React di tahun {tahunSekarang}.</p>
      
      {/* 2. Menambahkan perhitungan matematika langsung di JSX */}
      <p>Fakta acak: Tahukah kamu bahwa 5 + 5 = {5 + 5}?</p>
      
      <hr />
      <p>Selamat datang di Sesi 1.</p>
      <hr />
      
      <div>
        <h2>Alasan belajar React:</h2>
        <ul>
          {alasan.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App

```