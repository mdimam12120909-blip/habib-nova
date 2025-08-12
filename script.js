document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // Demo login (real login needs backend & database)
    if(user === "admin" && pass === "1234") {
        window.location.href = "home.html";
    } else {
        alert("Invalid username or password");
    }
});