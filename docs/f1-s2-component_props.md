# Sesi 2: Berpikir dalam Komponen & Props

Selamat datang di **Sesi 2: Berpikir dalam Komponen & Props**. Di sesi ini, kita akan mengubah cara pandangmu dari sekadar menulis kode HTML menjadi merancang arsitektur antarmuka (_UI Architecture_).

Mari kita mulai membedah dua konsep paling fundamental dalam React.

## 1. Komponen (Kepingan Lego UI)

Jika di HTML tradisional kita menulis kode dari atas ke bawah dalam satu _file_ panjang, di React kita memecah tampilan menjadi bagian-bagian kecil yang mandiri dan bisa digunakan ulang (_reusable_). Bagian-bagian kecil inilah yang disebut **Komponen**.

Mari kita ambil contoh kasus desain yang terstruktur. Bayangkan kita sedang merancang antarmuka untuk sebuah aplikasi _Routine Integrator_ yang bertujuan membantu pengguna mengatasi _decision fatigue_ (seperti kebingungan memilih menu makanan atau pakaian hari ini).

Alih-alih menulis seluruh halaman aplikasi dalam satu fungsi `App()`, kita bisa memecahnya menjadi komponen-komponen terpisah:

- `<Header />` (Judul dan navigasi atas)
- `<DecisionCard />` (Kotak yang menampilkan saran pakaian atau makanan)
- `<Button />` (Tombol aksi umum)

Dengan cara ini, jika kita butuh 5 kotak saran (_card_), kita tidak perlu menyalin kode HTML kotak tersebut 5 kali. Kita cukup memanggil komponen `<DecisionCard />` sebanyak 5 kali. Kode menjadi jauh lebih bersih dan mudah dikelola.

## 2. Props (Properties)

Jika komponen adalah kepingan Lego, lalu bagaimana cara mereka berkomunikasi? Di sinilah **Props** berperan.

_Props_ adalah cara komponen induk (_Parent_) mengirimkan data ke komponen anak (_Child_).

- Konsepnya persis seperti parameter pada fungsi JavaScript.
- **Aturan Emas Props:** Props bersifat _Read-Only_ (hanya baca). Komponen anak **tidak boleh dan tidak bisa** mengubah nilai _props_ yang diberikan oleh komponen induknya.

---

## 💻 Praktik: Membangun Struktur Komponen & Props

Mari kita terapkan konsep di atas ke dalam kode. Kita akan membuat aplikasi pembuat keputusan rutinitas sederhana dengan membagi kode ke dalam komponen `App` (Parent), `Header` (Child 1), dan `DecisionCard` (Child 2).

Buka kembali _file_ `src/App.jsx` dan gantilah dengan kode berikut:

```jsx
import './App.css';

// --- 1. KOMPONEN CHILD: Header ---
// Komponen ini menerima props bernama "title" dan "subtitle"
function Header(props) {
  return (
    <header style={{ marginBottom: '20px', borderBottom: '2px solid #ccc' }}>
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
    </header>
  );
}

// --- 2. KOMPONEN CHILD: DecisionCard ---
// Menggunakan "Destructuring" agar tidak perlu menulis props.category, cukup { category }
function DecisionCard({ category, suggestion, time }) {
  return (
    <div
      style={{
        border: '1px solid #007bff',
        padding: '15px',
        marginBottom: '10px',
        borderRadius: '8px',
      }}
    >
      <h3>Kategori: {category}</h3>
      <p>
        <strong>Saran:</strong> {suggestion}
      </p>
      <small>Waktu: {time}</small>
    </div>
  );
}

// --- 3. KOMPONEN PARENT: App ---
function App() {
  return (
    <div
      style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}
    >
      {/* Memanggil komponen Header dan mengirimkan Props */}
      <Header
        title="Routine Integrator"
        subtitle="Kurangi decision fatigue Anda hari ini."
      />

      <h2>Saran Rutinitas Hari Ini:</h2>

      {/* Memanggil komponen DecisionCard berkali-kali dengan Props yang berbeda */}
      <DecisionCard
        category="Pakaian"
        suggestion="Kemeja flanel biru dan celana chino hitam"
        time="Pagi (07:00)"
      />

      <DecisionCard
        category="Makan Siang"
        suggestion="Ayam bakar dan tumis kangkung"
        time="Siang (12:30)"
      />

      <DecisionCard
        category="Olahraga"
        suggestion="Lari ringan 3 km"
        time="Sore (16:30)"
      />
    </div>
  );
}

export default App;
```

### 🔍 Bedah Kode Penting:

1. **Deklarasi Komponen:** Perhatikan bahwa nama fungsi komponen (seperti `Header` dan `DecisionCard`) **wajib diawali dengan huruf kapital**. Ini cara React membedakan antara tag HTML biasa (seperti `<div>`) dan komponen kustom buatan kita.
2. **Destructuring Props:** Di komponen `DecisionCard`, alih-alih menerima parameter `(props)` lalu memanggilnya dengan `props.category`, kita langsung membongkar objeknya di parameter fungsi: `({ category, suggestion, time })`. Ini adalah _best practice_ yang akan sangat sering kamu temui di industri.
3. **Reusability:** Di dalam komponen `App`, kita memanggil `<DecisionCard />` sebanyak tiga kali dengan data yang berbeda-beda. Tampilan konsisten, logika tidak berulang.

---

## Tugas Mandiri Sesi 2:

Untuk menguji pemahamanmu sebelum kita masuk ke interaktivitas di Sesi 3, silakan buat komponen baru bernama `<Footer />` (Child 3).
Komponen ini harus menerima _props_ `authorName` dan `year`, lalu menampilkannya di bagian paling bawah aplikasi (misal: "Dibuat oleh Yohanes, 2026").

Selain itu, cobalah jelaskan dengan suara lantang (seolah kamu sedang mengajari junior _developer_): _Apa bedanya tag HTML biasa dengan Komponen React buatan sendiri?_

---

**Jawaban:**

```jsx
import { useState } from 'react';
import './App.css';

function Header(props) {
  return (
    <header style={{ marginBottom: '20px', borderBottom: '2px solid #ccc' }}>
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
    </header>
  );
}

function DecisionCard({ category, suggestion, time }) {
  return (
    <div
      style={{
        border: '1px solid #007bff',
        padding: '15px',
        marginBottom: '10px',
        borderRadius: '8px',
      }}
    >
      <h3>Kategori: {category}</h3>
      <p>
        <strong>Saran:</strong> {suggestion}
      </p>
      <small>Waktu: {time}</small>
    </div>
  );
}

function Footer(props) {
  return (
    <footer
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <p>
        Dibuat oleh {props.authorName}, {props.year}
      </p>
    </footer>
  );
}

function App() {
  return (
    <div
      style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}
    >
      {/* Memanggil komponen Header dan mengirimkan Props */}
      <Header
        title="Routine Integrator"
        subtitle="Kurangi decision fatigue Anda hari ini."
      />

      <h2>Saran Rutinitas Hari Ini:</h2>

      {/* Memanggil komponen DecisionCard berkali-kali dengan Props yang berbeda */}
      <DecisionCard
        category="Pakaian"
        suggestion="Kemeja flanel biru dan celana chino hitam"
        time="Pagi (07:00)"
      />

      <DecisionCard
        category="Makan Siang"
        suggestion="Ayam bakar dan tumis kangkung"
        time="Siang (12:30)"
      />

      <DecisionCard
        category="Olahraga"
        suggestion="Lari ringan 3 km"
        time="Sore (16:30)"
      />

      <Footer authorName="Yohanes" year="2026" />
    </div>
  );
}

export default App;
```

### 🔍 Bedah Kode (Apa yang Sudah Bagus?)

1. **Penggunaan Flexbox yang Tepat:** Penambahan `display: 'flex'`, `justifyContent: 'center'`, dan `alignItems: 'center'` pada `Footer` adalah praktik _styling_ modern yang sangat baik untuk memastikan konten selalu berada di tengah secara responsif.
2. **Pemanggilan Props yang Sesuai:** Mengirimkan _string_ `"Yohanes"` dan `"2026"` dari komponen induk (`App`) dan menangkapnya di komponen anak (`Footer`) menggunakan `props.authorName` dan `props.year` sudah dilakukan dengan alur yang benar.
3. **Hierarki yang Jelas:** Susunan `<Header />`, konten utama, lalu diakhiri dengan `<Footer />` mencerminkan struktur semantik web yang standar dan mudah dibaca.

---

### 🛠️ Area Optimasi (Bagaimana agar lebih efisien?)

Sebagai _developer_, kita selalu mencari cara agar kode lebih bersih (Clean Code) dan dinamis. Berikut adalah 3 langkah optimasi untuk kodemu:

**1. Terapkan Destructuring pada Props Footer**
Sama seperti yang kamu lakukan di komponen `<DecisionCard />`, kita bisa membongkar objek _props_ di parameter fungsi `<Footer />` agar tidak perlu menulis kata `props.` berulang kali.

- **Sebelum:** `function Footer(props) { return <p>{props.authorName}</p> }`
- **Sesudah:** `function Footer({ authorName, year }) { return <p>{authorName}</p> }`

**2. Buat Tahun Menjadi Dinamis**
Menulis _hardcode_ `"2026"` berarti kamu harus memperbarui kode ini secara manual tahun depan. Lebih efisien menggunakan objek `Date` bawaan JavaScript agar tahunnya selalu _up-to-date_ secara otomatis.

- **Implementasi di App:** `<Footer authorName="Yohanes" year={new Date().getFullYear()} />`

**3. Gunakan Metode `.map()` untuk Komponen yang Berulang (Prinsip DRY - Don't Repeat Yourself)**
Di sesi sebelumnya, kamu sudah curi _start_ menggunakan `.map()`. Praktik tersebut sangat sempurna untuk diterapkan pada `<DecisionCard />`. Daripada memanggil `<DecisionCard />` tiga kali secara manual, kita bisa menyimpan data rutinitas tersebut dalam sebuah _array_ di luar komponen, lalu melakukan _looping_.

### ✨ Kode yang Disempurnakan

Berikut adalah hasil akhir kode yang sudah menerapkan ketiga optimasi di atas:

```jsx
import './App.css';

// Data statis diekstrak ke luar komponen
const rutinitasHariIni = [
  {
    id: 1,
    category: 'Pakaian',
    suggestion: 'Kemeja flanel biru dan celana chino hitam',
    time: 'Pagi (07:00)',
  },
  {
    id: 2,
    category: 'Makan Siang',
    suggestion: 'Ayam bakar dan tumis kangkung',
    time: 'Siang (12:30)',
  },
  {
    id: 3,
    category: 'Olahraga',
    suggestion: 'Lari ringan 3 km',
    time: 'Sore (16:30)',
  },
];

function Header({ title, subtitle }) {
  return (
    <header style={{ marginBottom: '20px', borderBottom: '2px solid #ccc' }}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}

function DecisionCard({ category, suggestion, time }) {
  return (
    <div
      style={{
        border: '1px solid #007bff',
        padding: '15px',
        marginBottom: '10px',
        borderRadius: '8px',
      }}
    >
      <h3>Kategori: {category}</h3>
      <p>
        <strong>Saran:</strong> {suggestion}
      </p>
      <small>Waktu: {time}</small>
    </div>
  );
}

// Optimasi 1: Destructuring Props
function Footer({ authorName, year }) {
  return (
    <footer
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '20px',
      }}
    >
      <p>
        Dibuat oleh {authorName}, {year}
      </p>
    </footer>
  );
}

function App() {
  return (
    <div
      style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}
    >
      <Header
        title="Routine Integrator"
        subtitle="Kurangi decision fatigue Anda hari ini."
      />

      <h2>Saran Rutinitas Hari Ini:</h2>

      {/* Optimasi 3: Menggunakan .map() agar kode lebih bersih dan scalable */}
      {rutinitasHariIni.map((item) => (
        <DecisionCard
          key={item.id}
          category={item.category}
          suggestion={item.suggestion}
          time={item.time}
        />
      ))}

      {/* Optimasi 2: Tahun yang dinamis */}
      <Footer authorName="Yohanes" year={new Date().getFullYear()} />
    </div>
  );
}

export default App;
```

Sampai di titik ini, kamu sudah berhasil memisahkan UI menjadi komponen mandiri dan mengalirkan data antar komponen. Konsep HTML biasa (statis) dan Komponen React (dinamis, _reusable_, modular) sudah teraplikasi dengan jelas.

Kita sekarang siap masuk ke **Sesi 3: Interaktivitas Inti dengan `useState**`, di mana kita akan membuat aplikasi ini bisa merespons interaksi dari pengguna (misalnya, menekan tombol untuk mengganti saran pakaian secara acak). Apakah kamu siap untuk mempelajari cara komponen React menyimpan memorinya sendiri?
