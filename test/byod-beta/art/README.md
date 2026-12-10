# Las imágenes de BYOD

Todo lo que el juego dibuja con una imagen está aquí, y puedes editar cualquier archivo con tu programa de dibujo: el juego usa lo que encuentre al recargar la página. Mantén el nombre, el tamaño y la transparencia de cada archivo.

| Carpeta | Qué hay | Tamaño |
| --- | --- | --- |
| `tableros/` | El tablero de cada mazmorra, uno por archivo (`1-cisternas.png`...). Las salas tienen que seguir donde están, porque las casillas del juego se colocan encima. | 2048 × 1760 |
| `escenario/` | `mesa.png` (el tablero de la mesa visto desde arriba), `pared.png` (la pared del cuarto) y `master.png` (el master, con fondo transparente). | 1024 × 1024, 2048 × 1024, 1024 × 1024 |
| `modulos/` | La portada del módulo de cada mazmorra, que está en la balda. | 768 × 1024 |
| `pantalla/` | Los tres paneles de la pantalla del master. | 768 × 432 |
| `monstruos/<mazmorra>/` | Los monstruos de cada mazmorra; los dos últimos de `THEMES` son el élite y el jefe. | 288 × 288 |
| `heroes/` | Las figuras de cuerpo entero de cada clase. | 180 × 236 |
| `retratos/` | La cara de cada clase y su versión `-derrotado`. | 144 × 144 |
| `objetos/` | El cofre de las casillas de tesoro. | 128 × 128 |

Los monstruos, héroes, retratos, paneles y el cofre vienen de las colecciones Magia y Acero y La Marca Estelar, que están enteras en `TP/art-collections/`. Los tableros, la mesa, la pared, el master y los módulos los pintó el propio juego y se guardaron como PNG para poder retocarlos.

`caras/` guarda los dibujos de los símbolos que van en las caras de los dados (`caras/<nombre>.png`, cuadrados y con fondo transparente). Se suben desde el editor.

El master tiene siete dibujos en `escenario/`: `master.png` y `master-abierto`, `-susto`, `-ira`, `-risa`, `-derrota` y `-victoria`. En todos la cabeza está en el mismo sitio, porque los cristales de las gafas son piezas aparte que no se mueven.

Si borras uno de esos PNG pintados, el juego lo vuelve a dibujar él mismo. Para guardarlo otra vez como archivo, sirve el juego con `python3 tools/serve.py` desde la carpeta `byod`, ábrelo y escribe `BYOD.exportArt()` en la consola del navegador. Solo se guardan los que faltan, así que nunca pisa uno que hayas editado.

El master tiene dos lentes que el juego dibuja encima para que brillen y parpadeen. Si mueves la cara en `master.png`, las lentes se recolocan con los números `214`, `298` y `204` del bloque "the master" de `index.html`.
