// Data akun (array berisi objek)
const dataUser = [
    { username: "erika", password: "12345", nama: "Erika" },
    { username: "dosen", password: "dosen123", nama: "Bapak/Ibu Dosen" }
];

// Mengambil DOM
const formLogin = document.getElementById("formlogin");
const pesan = document.getElementById("pesan");

// Event submit
formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const inputUsername = document.getElementById("username").value;
    const inputPassword = document.getElementById("password").value;

    // Cek akun dengan method find
    const cekUser = dataUser.find(function (user) {
        return user.username === inputUsername && user.password === inputPassword;
    });

    if (cekUser) {
        sessionStorage.setItem("login", cekUser.nama);
        window.location.href = "portofolio.html";
    } else {
        pesan.textContent = "Username atau password salah";
    }
});