console.log('Vite is running!')
console.log(localStorage);

// logout handler
const logoutBtn = document.querySelector('#logoutBtn');
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    window.location.replace('/login.html');
    console.log('logout berhasil');
});