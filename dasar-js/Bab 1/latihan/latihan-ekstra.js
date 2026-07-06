const mahasiswa = [
  { nama: "Budi", nilaiTugas: 80, nilaiUjian: 90, absen: 2 },
  { nama: "Siti", nilaiTugas: 95, nilaiUjian: 85, absen: 0 },
  { nama: "Andi", nilaiTugas: 60, nilaiUjian: 50, absen: 5 },
  { nama: "Dika", nilaiTugas: 100, nilaiUjian: 95, absen: 1 },
];
const prosesNilai = () => {
  const siswaRajin = mahasiswa.filter(({ absen }) => absen < 4);
  const hasilUjian = siswaRajin.map(({ nama, nilaiTugas, nilaiUjian }) => {
    const totalNilai = nilaiTugas * 0.4 + nilaiUjian * 0.6;

    return {
      nama,
      nilaiAkhir: totalNilai,
      grade : totalNilai>= 85 ? "A" : totalNilai >= 70 ? "B" : "C",
    };
  });
  const nilaiTertinggi = hasilUjian.reduce(
    (max, {nilaiAkhir}) => {
        return nilaiAkhir > max ? nilaiAkhir: max;
    },0
  );
  console.log(hasilUjian);
  console.log(`Nilai Tertinggi : ${nilaiTertinggi}`);

};

prosesNilai();
