import ambilArtikel from "./api.js";

const jalankanAplikasi = async () => {
	const dataArtikel = await ambilArtikel();
	const artikelUserSatu = dataArtikel.filter(({userId}) => userId == 1);
	const artikelUserDua = artikelUserSatu.map(({title,id}) => `Judul : ${title} (ID : ${id})`);
	const artikelUserTiga = artikelUserSatu.reduce((acc,{title}) => acc + title.length,0)

	console.log(artikelUserDua)
	console.log(artikelUserTiga)
}

jalankanAplikasi();
