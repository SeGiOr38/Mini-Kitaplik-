import React from "react";

export default function KitapKarti({ id, baslik, yazar, kategori, favorideMi, favoriToggle }) {
  return (
    <div className="kitap-karti">
      <div>
        <h3>{baslik}</h3>
        <p>{yazar} · {kategori}</p>
      </div>
      <button
        className={favorideMi ? "favori aktif" : "favori"}
        onClick={() => favoriToggle(id)}
      >
        {favorideMi ? "★ Favoride" : "☆ Favori Ekle"}
      </button>
    </div>
  );
}