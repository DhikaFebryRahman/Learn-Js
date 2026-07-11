import { error, log } from "console";
import fs from "fs/promises";

const bacaDatabase = async () => {
  try {
    const fileMentah = await fs.readFile("database.json", "utf-8");
    const dataUser = JSON.parse(fileMentah);
    console.log(`Data berhasil dibaca dari Database`);
  } catch (error) {
    console.log(`Gagal membaca file:`, error);
  }
};

const tambahUser = async (usernameBaru, roleBaru) => {
  try {
    const fileMentah = await fs.readFile("database.json", "utf-8");
    const dataUser = JSON.parse(fileMentah);
    const idIncrement = dataUser.length + 1;
    dataUser.push({ id: idIncrement, username: usernameBaru, role: roleBaru });

    const teksBaru = JSON.stringify(dataUser, null, 2);
    await fs.writeFile("database.json", teksBaru);

    console.log(`Berhasil Nambah User!\n`);
    console.log(dataUser);
  } catch (error) {
    console.log(error);
  }
};

const hapusUser = async (idTarget) => {
  try {
    const fileMentah = await fs.readFile("database.json", "utf-8");
    const dataUser = JSON.parse(fileMentah);

    const dataSisa = dataUser.filter(({ id }) => id !== idTarget);
    const teksBaru = JSON.stringify(dataSisa, null, 2);
    await fs.writeFile("database.json", teksBaru);

    console.log("Data berhasil di hapus");
  } catch (error) {
    console.log(error);
  }
};

const updateUser = async (idTarget,roleBaru) => {
  try {
    const fileMentah = await fs.readFile("database.json", "utf-8");
    const dataUser = JSON.parse(fileMentah);

    const dataTerupdate = dataUser.map((user) => {
      if (user.id == idTarget) {
        user.role = roleBaru;
        return user;
      } else {
        return user;
      }
    });
    const teksBaru = JSON.stringify(dataTerupdate,null,2);
    await fs.writeFile("database.json", teksBaru);
    console.log(`Data berhasil di update!`);
  } catch (error) {
    console.log(error);
  }
};

bacaDatabase();
updateUser(2,'admin')
