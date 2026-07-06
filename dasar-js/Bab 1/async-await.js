const ambilDataUser = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    const namaUser = users.map(users => users.name);
    console.log(namaUser);
};

ambilDataUser();