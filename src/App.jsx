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
