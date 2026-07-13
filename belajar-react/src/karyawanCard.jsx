const KaryawanCard = (props) => {
  return (
    <div
      style={{
        border: "2px solid blue",
        padding: "10px",
        margin: "10px",
      }}>
		<h3>kartu karyawan</h3>
		<p>Nama : {props.namaKaryawan}</p>
		<p>Jabatan : {props.jabatanKaryawan}</p>
	  </div>
  );
};

export default KaryawanCard;
