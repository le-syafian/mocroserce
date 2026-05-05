// login and redirect to home page

// mengambil form login
const loginForm = document.querySelector('#loginForm');

// menambahkan event listener
loginForm.addEventListener('submit', (event) => {
    // mencegah reload halaman saat form disubmit
    event.preventDefault();

    // mengambil data dari form
    const email = loginForm.email.value.trim().toLowerCase();
    const password = loginForm.password.value;

    // create login session
    function setLoginSession(token, durationInMinutes) {
        const now = Date.now();
        const expirationTime = now + durationInMinutes * 60 * 1000; // convert minutes to milliseconds
        const loginSession = {
            token: token,
            dateCreated: now,
            expirationTime: expirationTime
        };
        localStorage.setItem('loginSession', JSON.stringify(loginSession));
    }
    
    
        // validasi login
        if (email === 'admin@email.com' && password === 'password') {
            
            // set login session
            setLoginSession('1212', 1); // set session duration to 1 minutes
            window.location.replace('/index.html');
            console.log('login berhasil');
        }
            else {
                alert('email atau password salah');
            }
});

