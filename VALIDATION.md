# Validación del jardín vivo

Fecha de ejecución: **2026-06-26**

## Entorno

- Chromium automatizado con Playwright.
- Resolución principal de grabación: 1366 × 768.
- Movimiento reducido desactivado para observar la secuencia completa.
- Código ejecutado: los archivos finales `index.html`, `styles.css` y `script.js`.
- El sandbox del entorno bloquea la navegación directa a direcciones `file://` y `http://127.0.0.1`; por ello la prueba cargó esos mismos archivos en Chromium mediante `page.set_content()` y ejecutó `startDemo()`, que es el método llamado automáticamente por `?demo=1`.
- La grabación de Playwright es visual y no captura la salida de audio. La música sí está implementada mediante Web Audio API y se activa con el primer toque del usuario.

## Resultado general

**APROBADO**

- Cero errores JavaScript durante la ejecución automatizada.
- `node --check script.js`: correcto.
- 15 escondites y 15 identificadores únicos.
- Ningún ID HTML duplicado.
- Video real del ciclo completo generado.
- Capturas de todos los estados generadas.

## Evidencia

```text
evidence/demo-jardin-vivo.mp4
evidence/contacto-estados.png
evidence/01-dia-vivo.png
evidence/02-primer-fallo.png
evidence/03-tarde.png
evidence/04-atardecer.png
evidence/05-lluvia-noche.png
evidence/06-reinicio.png
evidence/07-celebracion.png
evidence/08-mensaje-final.png
evidence/validation-results.json
```

## Prueba de escena viva

Se compararon dos renders separados por 1.8 segundos sin interacción.

Resultados:

- nubes: posición horizontal modificada;
- pétalos: posición horizontal y vertical modificada;
- mariposa: posición horizontal modificada;
- una flor pasó de crecimiento `0.007` a `1.000`;
- diferencia media de píxeles: `6.638`;
- `13.94 %` de los píxeles cambiaron más de 12 niveles.

La escena contiene simultáneamente:

- 640 briznas de césped;
- 62 flores;
- 11 nubes;
- 8 mariposas;
- 34 pétalos ambientales;
- 3 ranitas;
- luciérnagas nocturnas;
- objetos SVG con movimiento independiente.

## Prueba de día a noche

Cada transición se ejecutó durante 1.6 segundos.

| Estado | Sol X | Sol Y | Luna Y | Estrellas | Lluvia |
|---|---:|---:|---:|---:|---|
| Día | 0.730 | 0.150 | 0.780 | 0 | No |
| Tarde | 0.546 | 0.280 | 0.780 | 0 | No |
| Atardecer | 0.361 | 0.448 | 0.780 | 0 | No |
| Noche parcial | 0.177 | 0.656 | 0.281 | 74 | No |
| Noche completa | 0.140 | 0.700 | 0.180 | 96 | Sí |

La trayectoria confirma que el sol baja físicamente, la luna sube de forma monotónica y las estrellas aparecen escalonadamente.

## Prueba de lluvia

Después de solicitar el cuarto estado:

- tiempo medido: `460 ms`;
- intensidad alcanzada: `0.934`;
- gotas configuradas: `230`;
- salpicaduras activas en la muestra: `30`;
- objetivo de lluvia: `1.0`.

La lluvia queda activa hasta reiniciar. El motor dibuja varias profundidades, inclinación por viento, salpicaduras, ondas y acumulación visual en el suelo.

## Prueba de victoria

La validación visual confirmó:

- desaparición gradual de lluvia;
- separación visual de nubes;
- regreso visible del sol;
- recuperación de color;
- levantamiento y apertura de flores;
- salto de ranitas;
- cruce acelerado de mariposas;
- pétalos y destellos;
- apertura y brillo del escondite;
- espera de 3.4 segundos antes del mensaje.

## Música y tensión

La implementación incluye:

- base armónica continua;
- melodía por pasos;
- cinco patrones de tensión;
- aumento de tempo tras cada error;
- cambio de notas y armonía;
- ruido de lluvia;
- efectos por categoría de meme;
- efecto de patito sintetizado;
- melodía de celebración.

La propiedad `audio.tension` se actualiza con los intentos usados de 0 a 4.

## Pruebas responsive

| Resolución | Desbordamiento horizontal | Objetos fuera del escenario | Objetos menores de 44 px |
|---|---|---|---|
| 360 × 800 | No | 0 | 0 |
| 390 × 844 | No | 0 | 0 |
| 412 × 915 | No | 0 | 0 |
| 768 × 1024 | No | 0 | 0 |
| 1366 × 768 | No | 0 | 0 |
| 1920 × 1080 | No | 0 | 0 |

## Modo demo y debug

La aplicación detecta:

```text
?demo=1
?debug=1
?demo=1&debug=1
```

El demo ejecuta el ciclo completo. El panel de depuración muestra el estado actual, intentos, oscuridad, lluvia, sol, luna, estrellas y FPS.
