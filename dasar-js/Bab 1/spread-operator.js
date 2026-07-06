const makanan = [" Nasi Goreng", " Sate"];
const minuman = [" Es Teh", " Kopi"];
const menuRestoran = [...makanan, ...minuman];

const dataDasar = { nama: "Hermawan", asal: "Blitar" };
const dataKaryawan = { ...dataDasar, posisi: "Programmer" };
const arrayDataKaryawan = [
  `${dataKaryawan.nama}, ${dataKaryawan.asal}, ${dataKaryawan.posisi}`,
];

 console.log(`Menu Restoran Kami :${menuRestoran}\nList Karyawan kami : ${arrayDataKaryawan}`);

