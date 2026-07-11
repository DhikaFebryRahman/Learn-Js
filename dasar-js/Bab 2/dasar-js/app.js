import { cekLogin, tambah, kurang, kali } from "./matematika.js";

const cobaMasuk = async () => {
    try {
        const cekMlebu = await cekLogin (`dika@gmail.com` , 12345);
        console.log(cekMlebu)
    }catch (error){
        console.log(error)
    }

} 
cobaMasuk();
