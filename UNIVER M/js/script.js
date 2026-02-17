document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;

    if(nombre === "" || correo === ""){
        document.getElementById("mensaje").innerHTML = 
        "Por favor completa todos los campos.";
    } else {
        document.getElementById("mensaje").innerHTML = 
        "Gracias por tu opinión, " + nombre + ".";
    }
});
