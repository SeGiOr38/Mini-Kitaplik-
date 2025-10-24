import React, { useState, useEffect } from "react";
import AramaCubugu from "./components/AramaCubugu";
import KategoriFiltre from "./components/KategoriFiltre";
import KitapListe from "./components/KitapListe";
import FavoriPaneli from "./components/FavoriPaneli";
import "./index.css";
import './App.css';

const kitaplarData = [
  { id: 1, baslik: "React'e Giriş", yazar: "D. Usta", kategori: "Web" },
  { id: 2, baslik: "İleri JavaScript", yazar: "S. Kılıç", kategori: "Web" },
  { id: 3, baslik: "Veri Yapıları", yazar: "A. Demir", kategori: "CS" },
  { id: 4, baslik: "Algoritmalar", yazar: "E. Kaya", kategori: "CS" },
  { id: 5, baslik: "UI/UX Temelleri", yazar: "N. Akın", kategori: "Tasarım" },
];

export default function App() {
  const [aramaMetni, setAramaMetni] = useState(localStorage.getItem("arama") || "");
  const [kategori, setKategori] = useState("Tümü");
  const [favoriler, setFavoriler] = useState(
    JSON.parse(localStorage.getItem("favoriler")) || []
  );

  useEffect(() => {
    localStorage.setItem("arama", aramaMetni);
    localStorage.setItem("favoriler", JSON.stringify(favoriler));
  }, [aramaMetni, favoriler]);

  const filtrelenmisKitaplar = kitaplarData.filter((kitap) => {
    const aramaUygun =
      kitap.baslik.toLowerCase().includes(aramaMetni.toLowerCase()) ||
      kitap.yazar.toLowerCase().includes(aramaMetni.toLowerCase());
    const kategoriUygun = kategori === "Tümü" || kitap.kategori === kategori;
    return aramaUygun && kategoriUygun;
  });

  const favoriToggle = (id) => {
    setFavoriler((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="container">
      <h1>Mini Kitaplık</h1>
      <div className="controls">
        <AramaCubugu aramaMetni={aramaMetni} setAramaMetni={setAramaMetni} />
        <KategoriFiltre kategori={kategori} setKategori={setKategori} />
      </div>
      <div className="content">
        <KitapListe
          kitaplar={filtrelenmisKitaplar}
          favoriler={favoriler}
          favoriToggle={favoriToggle}
        />
        <FavoriPaneli
          favoriler={favoriler}
          kitaplar={kitaplarData}
          favoriToggle={favoriToggle}
        />
      </div>
    </div>
  );
}