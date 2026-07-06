const hargaSepatu = [400000, 250000, 600000];
const hargaDiskon = hargaSepatu.map(harga => harga - 50000);
console.log(`Harga asli : ${hargaSepatu} \nHarga setelah diskon : ${hargaDiskon}`);