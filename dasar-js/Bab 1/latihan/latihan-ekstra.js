const mahasiswa = [
  { nama: "Budi", nilaiTugas: 80, nilaiUjian: 90, absen: 2 },
  { nama: "Siti", nilaiTugas: 95, nilaiUjian: 85, absen: 0 },
  { nama: "Andi", nilaiTugas: 60, nilaiUjian: 50, absen: 5 },
  { nama: "Dika", nilaiTugas: 100, nilaiUjian: 95, absen: 1 },
];
const prosesNilai = () => {
    const filteredMahasiswa = mahasiswa.filter((absen) => absen < 4);
    console.log (filteredMahasiswa)
}

prosesNilai();