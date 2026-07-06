const karyawan = {nama: "Hermawan", posisi: "BackEnd", gajiPokok: 5000000, bonus: 1000000}
const {nama, posisi, gajiPokok, bonus} = karyawan;
const hitungTotalGaji = (gajiPokok, bonus) => gajiPokok + bonus;
const totalGaji = hitungTotalGaji(gajiPokok,bonus);

console.log(`Karyawan bernama ${nama} dengan posisi ${posisi} Developer mendapatkan total gaji sebesar Rp${totalGaji}`)
