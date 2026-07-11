import { tambahBarang, hapusBarang, hitungTotalAset } from "./gudang.js";
import fs from "fs/promises";

const jalankanSistem = async () => {
  try {
const totalUang = await hitungTotalAset();
console.log("Total Aset Gudang Saat Ini: Rp", totalUang);

  } catch (error) {
    console.log(error);
  }
};

jalankanSistem();
