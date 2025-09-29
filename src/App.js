import React, { useEffect, useState } from "react";

function App() {
  const [kayitlar, setKayitlar] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api.php")
      .then(res => res.json())
      .then(data => setKayitlar(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Servis Kayıtları</h1>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Müşteri ID</th>
            <th>Ürün</th>
            <th>Seri No</th>
            <th>Arıza</th>
            <th>Servis Tarihi</th>
            <th>İşlem</th>
            <th>Ücret</th>
            <th>Teknisyen</th>
          </tr>
        </thead>
        <tbody>
          {kayitlar.map(kayit => (
            <tr key={kayit.id}>
              <td>{kayit.id}</td>
              <td>{kayit.musteriId}</td>
              <td>{kayit.urunAdi}</td>
              <td>{kayit.seriNo}</td>
              <td>{kayit.ariza}</td>
              <td>{kayit.servisTarihi}</td>
              <td>{kayit.islem}</td>
              <td>{kayit.ucret}</td>
              <td>{kayit.teknisyen}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
