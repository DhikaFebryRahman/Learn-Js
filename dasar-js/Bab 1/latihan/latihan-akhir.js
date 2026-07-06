const dapatkanDataKhusus = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users'); 
    const users = await response.json();
    const emailFiltered = users.filter(users => users.email.includes(".biz"));
    const data = emailFiltered.map(({name,email}) => `Nama : ${name} | Email : ${email}`)
    console.log(data);
};

dapatkanDataKhusus();