import { useState, useEffect } from "react";
import KaryawanCard from "./karyawanCard";

const App = () => {
  const [dataKaryawan, setDataKaryawan] = useState([]);

  const [namaPekerja, setNamaPekerja] = useState("Dika");
  const jabatan = "Developer";
  const ubahNama = () => {
    setNamaPekerja("Joko Tarup");
  };

  const [inputNama, setInputNama] = useState("");
  const [inputJabatan, setInputJabatan] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/karyawan")
      .then((res) => res.json())
      .then((data) => setDataKaryawan(data))
      .catch((err) => console.log("Gagal memuat data:", err));
  }, []);

  const tambahKaryawanBaru = async (e) => {
    e.preventDefault();

    const karyawanBaru = { nama: inputNama, jabatan: inputJabatan };

    try {
      const respons = await fetch("http://localhost:3000/api/karyawan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(karyawanBaru),
      });

      const hasil = await respons.json();

      if (hasil.data) {
        setDataKaryawan(hasil.data);
      }

      setInputNama("");
      setInputJabatan("");
    } catch (error) {
      console.log("Gagal menambah karyawan:", error);
    }
  };

  return (
    <div>
      <h1>Hello React!</h1>
      <p>Ini adalah komponen pertama saya</p>

      {dataKaryawan.map(({ nama, jabatan }, index) => (
        <KaryawanCard
          key={index}
          namaKaryawan={nama}
          jabatanKaryawan={jabatan}
        />
      ))}

      <button onClick={ubahNama}>Ganti Nama Karyawan</button>

      <form onSubmit={tambahKaryawanBaru}>
        <input
          type="text"
          placeholder="Masukkan Nama"
          value={inputNama}
          onChange={(e) => setInputNama(e.target.value)}
        />
        <input
          type="text"
          placeholder="Masukkan Jabatan"
          value={inputJabatan}
          onChange={(e) => setInputJabatan(e.target.value)}
        />
      </form>
      <button onClick={tambahKaryawanBaru}>Tambah karyawan</button>
    </div>
  );
};

export default App;
