const keranjang = [
    { produk: "Kaos", harga: 50000, adaDiskon: true },
    { produk: "Celana", harga: 100000, adaDiskon: false },
    { produk: "Topi", harga: 30000, adaDiskon: true },
    { produk: "Sepatu", harga: 250000, adaDiskon: false }
];

const totalBayar = keranjang.reduce((acc, {harga,adaDiskon}) => acc + (adaDiskon == true ? harga * 0.8 : harga),0 );

console.log (totalBayar);