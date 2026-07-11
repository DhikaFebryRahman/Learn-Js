const getUser = async () => {
    const response = await fetch (`https://jsonplaceholder.typicode.com/users`);
    const data = await response.json();
    const emailFiltered = data.filter(user => user.email.endsWith(`.biz`));
    const profile = emailFiltered.map(({name,email}) => `Nama : ${name} | Email : ${email}`);
    console.log(profile)
}
getUser();