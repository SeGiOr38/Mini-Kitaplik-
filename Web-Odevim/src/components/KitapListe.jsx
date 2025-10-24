import React from "react";
import KitapKarti from "./KitapKarti";

export default function KitapListe({ kitaplar, favoriler, favoriToggle }) {
  return (
    <div className="kitap-liste">
      {kitaplar.map((kitap) => (
        <KitapKarti
          key={kitap.id}
          {...kitap}
          favorideMi={favoriler.includes(kitap.id)}
          favoriToggle={favoriToggle}
        />
      ))}
    </div>
  );
}