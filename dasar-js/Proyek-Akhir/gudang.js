import fs from "fs/promises";
import { json } from "stream/consumers";

const tambahBarang = async (namaBarang, harga, stok) => {
  try {
    const response = await fs.readFile("inventaris.json", "utf-8");
    const jsonResponse = JSON.parse(response);
    const idAutoIncrement = jsonResponse.length + 1;
    jsonResponse.push({
      id: idAutoIncrement,
      namaBarang: namaBarang,
      harga: harga,
      stok: stok,
    });
    const teksBaru = JSON.stringify(jsonResponse, null, 2);
    await fs.writeFile("inventaris.json", teksBaru);

    console.log("Data Berhasil di Tambahkan!");
    console.log(jsonResponse);
  } catch (error) {
    console.log(error);
  }
};

const hapusBarang = async (idTarget) => {
  try {
    const response = await fs.readFile("inventaris.json", "utf-8");
    const jsonResponse = JSON.parse(response);

    const dataSisa = jsonResponse.filter(({ id }) => id !== idTarget);
    const teksBaru = JSON.stringify(dataSisa, null, 2);
    await fs.writeFile("inventaris.json", teksBaru);

    console.log("Barang Sukses di Hapus!");
  } catch (error) {
    console.log(error);
  }
};

const hitungTotalAset = async () => {
  try {
    const response = await fs.readFile("inventaris.json", "utf-8");
    const responseJson = JSON.parse(response);

    const hitung = responseJson.map(({ harga, stok }) => harga * stok);
	const totalAkhir = hitung.reduce((acc,harga) => acc + harga,0);
	console.log (totalAkhir)
    return totalAkhir;
  } catch (error) {
    console.log(error);
  }
};

export {tambahBarang,hapusBarang,hitungTotalAset}
