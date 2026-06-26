# El jardín vivo del mensaje secreto

Regalo web interactivo creado con **HTML5, CSS3, SVG personalizado, Canvas 2D y JavaScript vanilla**. No usa frameworks, servicios externos ni imágenes pegadas como escenario principal.

## Estructura

```text
regalo-jardin-secreto/
├── index.html
├── styles.css
├── script.js
├── README.md
├── VALIDATION.md
└── evidence/
    ├── demo-jardin-vivo.mp4
    ├── contacto-estados.png
    └── capturas de estados
```

## Ejecución normal

1. Conserva `index.html`, `styles.css` y `script.js` en la misma carpeta.
2. Abre `index.html` en Chrome, Edge, Firefox o Safari.
3. Pulsa **Entrar al jardín secreto**. Ese primer toque habilita el audio permitido por el navegador.
4. Elige uno de los 15 objetos y confirma antes de abrirlo.

También puede publicarse sin cambios en GitHub Pages, Netlify, Cloudflare Pages o cualquier hosting estático.

## Modo de demostración

Abre:

```text
index.html?demo=1
```

La secuencia automática muestra:

1. Día vivo durante cinco segundos.
2. Primer fallo y tarde.
3. Segundo fallo y atardecer.
4. Tercer fallo, luna y estrellas.
5. Cuarto fallo, noche completa y lluvia.
6. Lluvia visible durante más de cinco segundos.
7. Reinicio con regreso del sol.
8. Acierto simulado.
9. Celebración.
10. Mensaje final.

El modo demo conserva las animaciones completas aunque el sistema tenga activado “reducir movimiento”, porque su propósito es validar visualmente la escena.

## Panel de depuración

Abre:

```text
index.html?debug=1
```

También se pueden combinar ambos modos:

```text
index.html?demo=1&debug=1
```

El panel muestra estado visual, intentos, oscuridad, lluvia, sol, luna, estrellas y FPS.

## Motor de escena

`SceneEngine`, dentro de `script.js`, controla la escena completa con `requestAnimationFrame`:

- cinco estados coordinados de día a noche;
- trayectoria física del sol;
- subida progresiva de la luna;
- 96 estrellas con aparición escalonada y parpadeo irregular;
- 11 nubes volumétricas en tres capas de parallax;
- 640 briznas de pasto en tres profundidades;
- 62 flores con crecimiento por etapas;
- 230 gotas de lluvia simultáneas;
- salpicaduras y ondas;
- pétalos, mariposas, luciérnagas y destellos;
- tres ranitas con respiración, parpadeo, salto y reacción;
- celebración de 3.4 segundos antes del mensaje.

## Flores

Cada flor se genera con parámetros distintos de tamaño, color, retraso, profundidad, inclinación y fase. La secuencia visual es:

1. tallo;
2. hojas;
3. botón;
4. apertura de pétalos;
5. balanceo por viento.

La lluvia inclina el tallo, reduce la apertura y añade gotas. La celebración levanta las flores, aumenta su apertura y genera pétalos.

## Escondites

Hay exactamente 15 objetos SVG personalizados:

- nube;
- globo;
- cometa;
- casita;
- farol;
- flor;
- rana;
- maceta;
- piedra;
- canasta;
- tronco;
- hoja;
- concha;
- nido;
- cofrecito.

No existen hitboxes visibles. Cada botón usa una forma de recorte aproximada al objeto, reacciona al toque, se eleva antes de confirmar y regresa físicamente al cancelar.

## Lógica

En cada partida:

- un escondite es correcto;
- seis son falsos especiales;
- ocho están vacíos;
- hay cuatro oportunidades;
- cancelar la confirmación no consume oportunidad;
- cada error avanza un estado visual y aumenta la tensión musical;
- el cuarto error activa 230 gotas, salpicaduras y sonido de lluvia;
- al acertar, la escena regresa al día antes de mostrar la carta.

## Música y sonido

Todo el audio se genera localmente con Web Audio API:

- melodía de fondo;
- armonía ambiental;
- tempo y notas con mayor tensión tras cada error;
- selección de objetos;
- error suave;
- efecto de patito sintetizado;
- sonidos temáticos para cada tarjeta;
- ruido de lluvia;
- melodía de celebración.

Los navegadores exigen una interacción del usuario antes de reproducir audio. Por eso el primer toque en **Entrar al jardín secreto** desbloquea el sistema. En modo demo se intenta iniciar automáticamente y, si el navegador lo bloquea, aparece un aviso para tocar el control de sonido.

## Tarjetas de memes

Las tarjetas falsas son modales grandes y adaptables. Cambian ilustración SVG, color, fondo, etiqueta, título y efecto sonoro según la categoría:

- gamer y Robux;
- araña-nana;
- tacos;
- Yessy y concreto hidráulico;
- mezcla random;
- lugar vacío.

Los textos se editan en `script.js`, dentro de:

```javascript
const MEME_MESSAGES = Object.freeze([
```

## Mensaje final

El texto se encuentra en `index.html`, dentro de:

```html
<div class="message-card__body" id="messageLines">
```

La lectura en voz alta toma automáticamente esos mismos párrafos mediante `speechSynthesis`.

## Evidencia y pruebas

Consulta `VALIDATION.md` y la carpeta `evidence/`.

El video fue capturado durante la ejecución real del motor de escena. La grabación visual de Playwright no incluye la salida de audio; la música se comprueba directamente abriendo el proyecto y tocando el botón inicial.
