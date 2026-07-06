const nilaiUjian = [60, 75, 80, 55, 90, 45];
const lulusUjian = nilaiUjian.filter(nilai => nilai >= 75);
console.log(`Nilai ujian yang bisa lulus sebagai berikut : \n${lulusUjian}`);