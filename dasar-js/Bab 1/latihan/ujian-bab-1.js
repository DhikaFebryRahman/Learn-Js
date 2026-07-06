const transaksi = [
  {
    id: 1,
    pelanggan: "Dika",
    barang: "Laptop",
    harga: 5000000,
    qty: 1,
    status: "Sukses",
  },
  {
    id: 2,
    pelanggan: "Andi",
    barang: "Mouse",
    harga: 150000,
    qty: 2,
    status: "Dibatalkan",
  },
  {
    id: 3,
    pelanggan: "Siti",
    barang: "Keyboard",
    harga: 300000,
    qty: 3,
    status: "Sukses",
  },
  {
    id: 4,
    pelanggan: "Budi",
    barang: "Monitor",
    harga: 2000000,
    qty: 1,
    status: "Sukses",
  },
  {
    id: 5,
    pelanggan: "Dika",
    barang: "Flashdisk",
    harga: 100000,
    qty: 5,
    status: "Dibatalkan",
  },
];

const rekapPenjualan = () => {
  const transaksiBerhasil = transaksi.filter((transaksi) =>
    transaksi.status.includes("Sukses"),
  );
  const dataPembeli = transaksiBerhasil.map(({ pelanggan, harga, qty }) => ({
    nama: pelanggan,
    totalBayar: harga * qty,
  }));
  const totalPendapatan = dataPembeli.reduce((acc,{totalBayar}) => acc + totalBayar,0);
  const statusToko = totalPendapatan >=5000000 ? "Target Tercapai" : "Target Belum Tercapai";

  console.log(totalPendapatan);
  console.log(statusToko);
};

rekapPenjualan();