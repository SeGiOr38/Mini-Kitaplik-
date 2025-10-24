import React from "react";

export default function FavoriPaneli({ favoriler, kitaplar, favoriToggle }) {
  const favoriKitaplar = kitaplar.filter((k) => favoriler.includes(k.id));

  return (
    <div className="favori-panel">
      <h3>Favoriler ({favoriKitaplar.length})</h3>
      <ul>
        {favoriKitaplar.map((kitap) => (
          <li key={kitap.id}>
            {kitap.baslik}{" "}
            <button onClick={() => favoriToggle(kitap.id)}>Kaldır</button>
          </li>
        ))}
      </ul>
    </div>
  );
}