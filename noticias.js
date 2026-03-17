document.addEventListener("DOMContentLoaded", function () { //ejecuta lo que deseo de a funcion

    const popup = document.getElementById("popup");//llamo al elemento 
    const popupImg = document.getElementById("popup-img");
    const popupTitle = document.getElementById("popup-title");
    const popupText = document.getElementById("popup-text");
    const cerrarBtn = document.getElementById("cerrar-popup");

    const botones = document.querySelectorAll(".leer-mas");//trae a todos los elementos leer-mas

    botones.forEach(boton => { //por cada boton realiza algo
        boton.addEventListener("click", function (e) {
            e.preventDefault(); //cacela el comportamiento

            const noticia = this.closest(".noticia"); //busca la tarjeta de noticia 
            // se busca los datos 
            const img = noticia.querySelector("img")?.src || "";
            const titulo = noticia.querySelector("h3")?.innerText || "";
            const texto = noticia.querySelector(".texto-completo")?.innerHTML || "";

            popupImg.src = img;
            popupTitle.innerText = titulo;
            popupText.innerHTML = texto;

            
            popup.classList.add("active"); //muestrael p
        });
    });

    // Cerrar con botón
    cerrarBtn.addEventListener("click", function () {
        popup.classList.remove("active"); //quita la clase active 
    });

    // Cerrar al hacer click fuera
    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.classList.remove("active");
        }
    });

});