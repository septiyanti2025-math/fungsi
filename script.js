
function masuk() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user !== "" && pass !== "") {
        localStorage.setItem("login", user);
        document.getElementById("login").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
    } else {
        alert("Silakan isi data login!");
    }
}

function keluar() {
    localStorage.removeItem("login");
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("login").style.display = "block";
}

if (localStorage.getItem("login")) {
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}
