const gudang = [
  { barang: "Laptop", stok: 10, harga: 5000000, kondisiRusak: false },
  { barang: "Mouse", stok: 50, harga: 150000, kondisiRusak: true },
  { barang: "Keyboard", stok: 20, harga: 300000, kondisiRusak: false },
  { barang: "Monitor", stok: 5, harga: 2000000, kondisiRusak: true }
];

const totalNilaiAset = gudang.reduce((acc,{stok,harga,kondisiRusak}) => acc + (kondisiRusak == true ? 0 : stok * harga),0);

console.log(totalNilaiAset);