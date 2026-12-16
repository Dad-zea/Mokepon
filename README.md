# Mokepon — juego de combate por turnos

Ejercicio web en HTML, CSS y JavaScript. El jugador elige una criatura y combate contra un rival usando ataques de fuego, agua o tierra. El resultado se resuelve por rondas y cada participante empieza con tres vidas.

## Funciones observadas en el código

- Selección de una de seis criaturas.
- Ataques de fuego, agua o tierra.
- Elección aleatoria del ataque rival.
- Resultado de cada ronda, actualización de vidas y opción de reiniciar.

## Tecnologías

HTML5 · CSS3 · JavaScript sin framework.

## Estructura

```text
mokepon.html
Js/App.js
Styles/style.css
img/                 # imágenes de las criaturas
```

## Ejecución y verificación

Abre `mokepon.html` en un navegador y prueba selección, combate y reinicio. **Antes de considerar la ejecución validada, revisa las rutas de CSS y JavaScript del HTML:** actualmente parten de carpetas superiores (`../Styles` y `../Js`), aunque los archivos están dentro de este repositorio. También comprueba las rutas de imágenes. No se afirma aquí que la prueba de navegador haya sido ejecutada.

## Alcance

Es un ejercicio de lógica de programación y manipulación del DOM. No tiene backend, cuentas, multijugador ni persistencia. Verifica las licencias de imágenes y recursos antes de reutilizarlos fuera del contexto del curso.
