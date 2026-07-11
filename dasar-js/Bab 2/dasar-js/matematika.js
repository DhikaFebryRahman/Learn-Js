const tambah = (a, b) => a + b;
const kurang = (a, b) => a - b;
const kali = (a, b) => a * b;

const cekLogin = (emailInput,passwordInput) => {
  return new Promise((penerLe, kleruLe) => {
    emailInput == `dika@gmail.com` || passwordInput == 12345 ? 
      penerLe("Login Berhasil! Selamat Datang") :
      kleruLe(`Kleru Mbut! emailmu utowo passwordmu salah.`);
  });
};

export { cekLogin,tambah, kurang, kali };
