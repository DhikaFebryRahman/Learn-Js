import express from "express";
import cors from "cors";
import fs from "fs/promises";

const app = express();

app.use(cors());
app.use(express.json()); 

const pathDatabase = "./src/database.json";

app.get("/api/karyawan", async (req, res) => {
  try {
    const dataMentah = await fs.readFile(pathDatabase, "utf-8");
    res.json(JSON.parse(dataMentah));
  } catch (error) {
    res.status(500).json({ error: "Gagal membaca data" });
  }
});

app.post("/api/karyawan", async (req, res) => {
  try {
    const karyawanBaru = req.body;

    const dataMentah = await fs.readFile(pathDatabase, "utf-8");
    const dataKaryawan = JSON.parse(dataMentah);

    dataKaryawan.push(karyawanBaru);

    await fs.writeFile(pathDatabase, JSON.stringify(dataKaryawan, null, 2));

    res.json({ message: "Berhasil menambah karyawan!", data: dataKaryawan });
  } catch (error) {
    res.status(500).json({ error: "Gagal menyimpan data" });
  }
});

app.listen(3000, () => {
  console.log("Server Backend berjalan di http://localhost:3000");
});
