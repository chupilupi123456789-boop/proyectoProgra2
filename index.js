document.addEventListener("DOMContentLoaded", function () { //ejecuta lo que deseo de a funcion

    const btn = document.getElementById("btnExplorar");//llamo al elemento 

    if (btn) {
        btn.addEventListener("click", function () {
            window.location.href = "noticias.html";
        });
    }

});