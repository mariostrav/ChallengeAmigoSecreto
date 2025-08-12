// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];
const amigosLista = document.getElementById("listaAmigos");
const amigoSorteado = document.getElementById("resultado");


function agregarAmigo() {

    amigoAgregado = document.getElementById("amigo");  // Obtener el valor del input

    if ( amigoAgregado.value.trim() !== "" ) {
        amigos.push(amigoAgregado.value.trim()); // Agregar el amigo a la lista
        amigoAgregado.value = "";  // Limpiar el input después de agregar
        actualizarAmigos(); // Actualizar la lista de amigos en la interfaz
        
    } else {
        
        alert("Por favor, ingresa un nombre válido.");
        return;

    }

}


function actualizarAmigos() {
    amigosLista.innerHTML = ""; // Limpiar la lista antes de actualizar   
    for ( let i = 0; i < amigos.length; i++ ) {
        const elementoLista = document.createElement("li");
        elementoLista.textContent = amigos[i]; 
        amigosLista.appendChild(elementoLista);
    }

}


function sortearAmigo() {

    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    } else if (amigos.length < 2) {
        alert("Necesitas al menos dos amigos para hacer un sorteo.");
        return;

    } else

    IndiceSorteado = Math.floor(Math.random() * amigos.length); // Generar un índice aleatorio

    for (let i = 0; i < amigos.length; i++) {
        if (i === IndiceSorteado) {
            amigoSorteado.textContent = `El amigo sorteado es: ${amigos[i]}`; // Mostrar el amigo sorteado
    
        }
    
    }

       


}
