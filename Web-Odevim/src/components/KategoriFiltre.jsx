import React from "react";

export default function KategoriFiltre({ kategori, setKategori }) {
  return (
    <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
      <option value="Tümü">Tümü</option>
      <option value="Web">Web</option>
      <option value="CS">CS</option>
      <option value="Tasarım">Tasarım</option>
    </select>
  );
}