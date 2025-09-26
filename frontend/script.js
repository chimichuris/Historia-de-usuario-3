function mostrarRegistro() {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("register-screen").style.display = "block";
}

function mostrarLogin() {
    document.getElementById("register-screen").style.display = "none";
    document.getElementById("login-screen").style.display = "block";
}

document.getElementById("register-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let ci = document.getElementById("ci").value;
    let correo = document.getElementById("correo").value;
    let telefono = document.getElementById("telefono").value;
    let password = document.getElementById("password").value;

    alert(
        "Registro completado:\n" +
        "Nombre: " + nombre + "\n" +
        "Apellido: " + apellido + "\n" +
        "CI: " + ci + "\n" +
        "Correo: " + correo + "\n" +
        "Teléfono: " + telefono
    );
});
