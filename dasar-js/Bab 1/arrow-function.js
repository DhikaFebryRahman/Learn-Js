const nama = "Dhika Febry Rahman";
const hobby = "Game dan Cooding";

const umurTahunDepan = 1

const hitungUmur = (umurSekarang ,umurTahunDepan) => umurSekarang + umurTahunDepan;

let umur = hitungUmur(17, umurTahunDepan)

const HitungtahunLahir = (tahunSekarang ,umurSekarang) => tahunSekarang - umurSekarang;

const tahunLahir = HitungtahunLahir(2026, umur);

console.log (`Nama saya ${nama}, tahun depan saya berumur ${umur}, hobby saya ${hobby}, dan saya lahir ${tahunLahir}`);
