function mostrarTabla(rama) {
    const tablaMasculino = document.getElementById('masculino');//llamo al elemento 
    const tablaFemenino = document.getElementById('femenino');

    const btnMasculino = document.querySelector('button[onclick="mostrarTabla(\'masculino\')"]');//trae a todos los elementos mostrar tabala M
    const btnFemenino = document.querySelector('button[onclick="mostrarTabla(\'femenino\')"]');//trae a todos los elementos mostrar tabla F

    if (rama === 'masculino') {
        tablaMasculino.style.display = 'block';
        tablaFemenino.style.display = 'none';
        btnMasculino.classList.add('active');
        btnFemenino.classList.remove('active');
    } else {
        tablaMasculino.style.display = 'none';
        tablaFemenino.style.display = 'block';
        btnMasculino.classList.remove('active'); //quita la clase active 
        btnFemenino.classList.add('active');//muestrael btn
    }
}