let ataqueJugador
let ataqueEnemigo
let vidasJugador = 3 
let vidasEnemigo = 3


function iniciarJuego(){
    let sectionSeleccionarAtaque = document.getElementById('Seleccionar-ataque')
    sectionSeleccionarAtaque.style.display = 'none'

    let sectionReiniciar = document.getElementById('reiniciar')
    sectionReiniciar.style.display = 'none'

    let botonMascotaJugador = document.getElementById ('boton-mascota')
    botonMascotaJugador.addEventListener('click' , seleccionarMascotaJugador)

    let botonFuego = document.getElementById ('boton-fuego')
    botonFuego.addEventListener('click' , ataqueFuego)  
    let botonAgua = document.getElementById ('boton-agua')
    botonAgua.addEventListener('click' , ataqueAgua)  
    let botonTierra = document.getElementById ('boton-tierra')
    botonTierra.addEventListener('click' , ataqueTierra)
    
    let botonReiniciar = document.getElementById('reiniciar')
    botonReiniciar.addEventListener('click', reiniciarJuego)

}



function seleccionarMascotaJugador(){
    let sectionSeleccionarMascota = document.getElementById('Seleccionar-mascota')
    sectionSeleccionarMascota.style.display = 'none'


    let sectionSeleccionarAtaque = document.getElementById('Seleccionar-ataque')
    sectionSeleccionarAtaque.style.display = 'flex'


    let inputHipodoge = document.getElementById('hipodoge')
    let inputCapipepo = document.getElementById('capipepo')
    let inputratigueya = document.getElementById('ratigueya')
    let inputlangostelvis = document.getElementById('langostelvis')
    let inputtucapalma = document.getElementById('tucapalma')
    let inputpydos = document.getElementById('pydos')
    let spanMascotaJugador = document.getElementById('mascota-jugador')

    if(inputHipodoge.checked){
        spanMascotaJugador.innerHTML = 'Hipodoge' 

    }else if(inputCapipepo.checked){
         spanMascotaJugador.innerHTML = 'Capipepo' 
    }else if(inputratigueya.checked){
       spanMascotaJugador.innerHTML = 'ratigueya' 
    }else if(inputlangostelvis.checked){
        spanMascotaJugador.innerHTML = 'langostelvis' 
    }else if(inputtucapalma.checked){
        spanMascotaJugador.innerHTML = 'tucapalma' 
    }else if(inputpydos.checked){
        spanMascotaJugador.innerHTML = 'Pydos' 
    }else {alert('selecciona una mascota')}

    seleccionarMascotaEnemigo()

}

    //Oponente

  function aleatorio(min, max) {
                    return Math.floor(Math.random() * (max - min + 1)) + min
                }

function seleccionarMascotaEnemigo(){
    let mascotaAleatorio = aleatorio (1,6)
    let spanMascotaEnemigo = document.getElementById('mascota-enemigo')
  
   

    if(mascotaAleatorio == 1){
        spanMascotaEnemigo.innerHTML = 'Hipodoge'
    } else if(mascotaAleatorio == 2){
        spanMascotaEnemigo.innerHTML = 'capipeto'
    } else if (mascotaAleatorio == 3){
        spanMascotaEnemigo.innerHTML = 'ratigueya'
    }   else if (mascotaAleatorio == 4){
        spanMascotaEnemigo.innerHTML = 'langostelvis'
    } else if (mascotaAleatorio == 5){
        spanMascotaEnemigo.innerHTML = 'tucapalma'
    }   else {spanMascotaEnemigo.innerHTML = 'pydos'}
    
}
   

function ataqueFuego(){
    ataqueJugador = 'FUEGO'
    ataqueAleatorioEnemigo()
   
}
function ataqueAgua(){
    ataqueJugador = 'AGUA'
    ataqueAleatorioEnemigo()
   
}
function ataqueTierra(){ataqueJugador = 'TIERRA'
    ataqueAleatorioEnemigo() 
    
}

function ataqueAleatorioEnemigo(){
    let ataqueAleatorio = aleatorio (1,3)
    

    if(ataqueAleatorio == 1){
        ataqueEnemigo = 'FUEGO'
    } else if(ataqueAleatorio == 2){
        ataqueEnemigo = 'AGUA'
    } else {ataqueEnemigo = 'TIERRA'}   

    combate()
}

function combate(){
    let spanVidasJugador = document.getElementById('vidas-jugador')
    let spanVidasEnemigo = document.getElementById('vidas-enemigo')
    if (ataqueEnemigo == ataqueJugador) 

                {crearMensaje("EMPATE") 
            } else if (ataqueJugador == "FUEGO" && ataqueEnemigo == "TIERRA") 
                vidasEnemigo--
                spanVidasEnemigo.innerHTML = vidasEnemigo
            { 
                crearMensaje("GANASTE!")
            } if (ataqueJugador == "AGUA" && ataqueEnemigo == "FUEGO"){ 
                crearMensaje("GANASTE!")
                     vidasEnemigo--
                spanVidasEnemigo.innerHTML = vidasEnemigo
            } else if (ataqueJugador == "TIERRA" && ataqueEnemigo == "AGUA"){ 
                crearMensaje("GANASTE!")
                     vidasEnemigo--
                spanVidasEnemigo.innerHTML = vidasEnemigo
            } else {
                crearMensaje("PERDISTE")
                vidasJugador--
                spanVidasJugador.innerHTML = vidasJugador
                
           }

    // Revisar las vidas

    revisarVidas(

    )

}

function revisarVidas(){
    if(vidasEnemigo == 0){
        crearMensajeFinal("FELICITACIONES! Ganaste")
    }else if(vidasJugador == 0){
        crearMensajeFinal("Perdiste GAME OVER intentalo nuevamente!")
    }
}


function crearMensaje(resultado){ 
    let sectionMensajes = document.getElementById('resultado')   
    let ataquesDelJugador = document.getElementById('ataques-del-jugador')  
    let ataquesDelEnemigo = document.getElementById('ataques-del-enemigo')  

    
    let nuevoAtaqueJugador = document.createElement('p')
    let nuevoAtaqueEnemigo = document.createElement('p')

    sectionMensajes.innerHTML = resultado
    nuevoAtaqueJugador.innerHTML = ataqueJugador
    nuevoAtaqueEnemigo.innerHTML = ataqueEnemigo

    
    ataquesDelJugador.appendChild(nuevoAtaqueJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueEnemigo)

}

function crearMensajeFinal(resultadoFinal){ 
    let sectionMensajes = document.getElementById('mensajes')   
    
    
    sectionMensajes.innerHTML = resultadoFinal
    

    

     let botonFuego = document.getElementById ('boton-fuego')
      botonFuego.disabled = true
    let botonAgua = document.getElementById ('boton-agua')
      botonAgua.disabled = true
    let botonTierra = document.getElementById ('boton-tierra')
        botonTierra.disabled = true
    

    let sectionReiniciar = document.getElementById('reiniciar')
    sectionReiniciar.style.display = 'flex'

}

function reiniciarJuego(){
    location.reload()

}

window.addEventListener('load', iniciarJuego)