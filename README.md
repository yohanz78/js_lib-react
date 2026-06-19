# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Learning

### 📚 Sumber Daya Utama (Resources)

1. Dokumentasi Resmi React (react.dev): Fokus pada bagian "Learn React". Ini adalah single source of truth terbaik saat ini.
2. Video / Kursus: Kamu bisa langsung melompat ke modul React pada online course Udemy dari Dr. Angela Yu, ini akan sangat menghemat waktu daripada mencari tutorial acak di YouTube.
3. Environment: Gunakan Vite untuk inisialisasi project lokal, bukan lagi create-react-app yang sudah usang.

### 🗺️ Roadmap React

#### Fase 1: Dasar React

[**Sesi 1: Ekosistem & Langkah Pertama**](./docs/f1-s1-ekosistem_setup.md)

- **Target:** Setup Vite dan memahami cara React merender halaman.
- **Aktivitas:**
- Inisialisasi _project_ pertama dengan Vite (`npm create vite@latest`).
- Membersihkan _boilerplate_ bawaan Vite.
- Memahami struktur folder (`src`, `main.jsx`, `App.jsx`).
- Eksplorasi penulisan sintaks JSX secara langsung.

[**Sesi 2: Berpikir dalam Komponen & Props**](./docs/f1-s2-component_props.md)

- **Target:** Memecah UI menjadi komponen mandiri dan mengirim data antar komponen.
- **Aktivitas:**
- Membuat komponen fungsional sederhana (misal: Header, Button, Card).
- Mengirim data dinamis (_Props_) dari komponen induk ke komponen anak.
- Latihan: Membuat UI statis sebuah aplikasi daftar tugas (_task list_) atau rutinitas harian sederhana dengan komponen yang dipecah.

**Sesi 3: Interaktivitas Inti dengan `useState`**

- **Target:** Menguasai _hook_ paling krusial di React untuk mengelola memori komponen.
- **Aktivitas:**
- Mempelajari cara deklarasi dan pembaruan `useState`.
- Memahami aturan utama: _State_ bersifat _immutable_ (tidak boleh diubah langsung, harus lewat fungsi _setter_).
- Latihan: Menambahkan fitur _counter_ sederhana atau tombol _toggle_ (on/off) pada komponen.

**Sesi 4: List, Keys, dan Conditional Rendering**

- **Target:** Menampilkan data dari _array_ dan merender elemen secara kondisional.
- **Aktivitas:**
- Menggunakan `.map()` untuk merender elemen berulang dari _array of objects_.
- Memahami mengapa React wajib membutuhkan _Props_ `key` yang unik saat merender _list_.
- Menggunakan _Ternary Operator_ (`? :`) dan _Logical AND_ (`&&`) untuk menyembunyikan/menampilkan elemen.

**Sesi 5: Form dan Input (Controlled Components)**

- **Target:** Mengambil dan mengelola data yang diinput oleh _user_.
- **Aktivitas:**
- Menghubungkan _input_ HTML dengan `useState` (konsep _Controlled Component_).
- Menangani _event_ `onSubmit` pada _form_ dan mencegah perilaku _default_ browser (`e.preventDefault()`).
- Latihan: Membuat form login sederhana atau form tambah data.

**Sesi 6: Mengelola Efek Samping dengan `useEffect` - Part 1**

- **Target:** Memahami cara kerja eksekusi kode di luar alur _render_ utama.
- **Aktivitas:**
- Sintaks dasar `useEffect` dan pemahaman tentang _Dependency Array_ (`[]`).
- Kapan `useEffect` berjalan: saat komponen _mount_, _update_, dan _unmount_.
- Praktik: Menyinkronkan _state_ dengan _Local Storage_ browser.

**Sesi 7: Data Fetching API dengan `useEffect` - Part 2**

- **Target:** Menghubungkan aplikasi React dengan _backend_ atau API publik.
- **Aktivitas:**
- Melakukan pemanggilan HTTP (menggunakan `fetch` API standar) di dalam `useEffect`.
- Mengelola _state_ untuk _Loading_, _Error_, dan _Data_.
- Latihan: Mengambil dan menampilkan data dari JSONPlaceholder API.

**Sesi 8: Menyederhanakan Logic dengan Custom Hooks**

- **Target:** Menerapkan prinsip _Clean Code_ di React (DRY - _Don't Repeat Yourself_).
- **Aktivitas:**
- Mengekstrak logika `useState` dan `useEffect` yang sering digunakan ke dalam fungsi JavaScript terpisah (_Custom Hook_).
- Latihan: Membuat _hook_ `useFetch` sendiri agar pemanggilan API di masa depan menjadi satu baris kode saja.

**Sesi 9: Final Mini-Project - Arsitektur & UI**

- **Target:** Merangkai semua konsep dalam satu aplikasi nyata.
- **Aktivitas:**
- Merancang arsitektur aplikasi (misal: "Aplikasi Pengelola Rutinitas" untuk mengurangi _decision fatigue_).
- Membangun struktur komponen penuh dan mengimplementasikan _form_ untuk menambah data.

**Sesi 10: Final Mini-Project - Logic & Penyelesaian**

- **Target:** Aplikasi fungsional yang berjalan baik tanpa _bug_ mayor.
- **Aktivitas:**
- Menyambungkan _state_ global atau mengangkat _state_ ke komponen induk terdekat (_Lifting State Up_).
- Mengimplementasikan filter, hapus, atau edit data.
- Refleksi dan _review_ menggunakan teknik Feynman.

#### Fase 2: Roadmap Mid-Level React Developer

**Sesi 11: Global State Management (2 Jam)**

- **Target:** Mengelola data yang perlu diakses oleh banyak komponen tanpa melakukan _prop-drilling_ (mengoper _props_ terlalu dalam).
- **Aktivitas:**
- Mempelajari bawaan React: **Context API**.
- Berkenalan dengan _library_ modern yang sangat populer dan ringan untuk _state management_: **Zustand** (sebagai alternatif Redux yang kurvanya terlalu curam untuk fase ini).

**Sesi 12: Routing & Navigasi Aplikasi (2 Jam)**

- **Target:** Membangun _Single Page Application_ (SPA) dengan banyak halaman tanpa harus _reload_ browser.
- **Aktivitas:**
- Instalasi dan setup **React Router v6**.
- Menerapkan navigasi dasar, parameter dinamis pada URL (`useParams`), dan _nested routes_ (rute bersarang).
- Melindungi halaman tertentu (misal: halaman _dashboard_ yang butuh _login_) dengan _Private Routes_.

**Sesi 13: Hooks Lanjutan (Advanced Hooks) (2 Jam)**

- **Target:** Menguasai _hooks_ untuk skenario yang lebih kompleks di luar `useState` dan `useEffect`.
- **Aktivitas:**
- **`useRef`:** Memanipulasi elemen DOM secara langsung (misalnya membuat input otomatis fokus) dan menyimpan nilai yang tidak memicu _re-render_.
- **`useReducer`:** Alternatif `useState` untuk logika _state_ yang sangat kompleks atau saling bergantung satu sama lain.

**Sesi 14: Optimasi Performa (2 Jam)**

- **Target:** Mencegah React melakukan _re-render_ yang tidak perlu agar aplikasi tetap cepat di perangkat dengan spesifikasi rendah.
- **Aktivitas:**
- Menggunakan **`React.memo`** untuk membungkus komponen agar tidak di- _render_ ulang jika _props_ -nya tidak berubah.
- Mempelajari **`useMemo`** untuk menyimpan hasil kalkulasi berat (_caching_).
- Mempelajari **`useCallback`** untuk menyimpan referensi fungsi antar _render_.

**Sesi 15: Modern Data Fetching & Caching (2 Jam)**

- **Target:** Meninggalkan `useEffect` biasa untuk pemanggilan API tingkat lanjut.
- **Aktivitas:**
- Berkenalan dengan **TanStack Query (React Query)** atau **SWR**. Di industri, _mid-level developer_ jarang melakukan _fetch_ data secara manual.
- Mengimplementasikan fitur _caching_, sinkronisasi data di latar belakang, dan penanganan _loading/error_ yang jauh lebih rapi.

**Sesi 16: Pengenalan Automated Testing (2 Jam)**

- **Target:** Memastikan kode yang ditulis tidak merusak fitur lain saat ada pembaruan (_regression_).
- **Aktivitas:**
- Berkenalan dengan ekosistem testing: **Vitest / Jest** dan **React Testing Library**.
- Menulis _Unit Test_ sederhana untuk memastikan sebuah komponen (misal: tombol) merender teks yang benar dan merespons klik dengan tepat.
