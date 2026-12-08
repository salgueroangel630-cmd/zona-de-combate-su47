ZONA DE COMBATE SU-47 BERKUT — MULTIJUGADOR ONLINE

CONTENIDO
- public/index.html: juego con el avión SU-47 Berkut y panel online.
- server.js: servidor de salas y retransmisión de jugadores.
- package.json: dependencia WebSocket.

PARA PROBAR EN TU PC
1. Instala Node.js 18 o posterior.
2. Abre una terminal en esta carpeta.
3. Ejecuta: npm install
4. Ejecuta: npm start
5. Abre http://localhost:3000
6. Pulsa Crear sala y comparte el código con el segundo jugador.

PARA JUGAR DESDE INTERNET
1. Sube esta carpeta a un servicio de hosting Node.js que permita WebSockets (por ejemplo, Render como Web Service).
2. Configura Build Command: npm install
3. Configura Start Command: npm start
4. Cuando el hosting publique la URL HTTPS, ambos jugadores abren esa misma URL.
5. El primero crea sala y comparte el código; el segundo lo introduce y pulsa Unirse.

IMPORTANTE
Este paquete incluye el servidor, pero no se ha desplegado en una cuenta de hosting. Para jugar desde redes diferentes, el servidor debe quedar publicado en internet. El servidor retransmite posiciones, orientación, salud y disparos visibles del segundo SU-47. La simulación local de enemigos/daño/oleadas todavía no es autoritativa compartida; ambos ven al aliado en tiempo real, pero la sincronización completa de una única partida cooperativa requiere una siguiente etapa de red.

CAMPAÑA CINEMATOGRÁFICA (ACTUALIZACIÓN)
- La campaña se juega dentro del propio canvas: introducción, briefing, radio, objetivos, informes de combate, epílogo y escena postcréditos.
- Avanza derrotando los jefes que aparecen cada 5 oleadas.
- Pulsa clic, Enter o toca la pantalla para avanzar las escenas.
- Se conservan los controles, armas, efectos y conexión de salas online existentes.
- El progreso narrativo de campaña es local en cada navegador; el servidor original sincroniza posiciones y disparos del aliado, no el progreso de misiones.

ACTUALIZACIÓN: 50 OLEADAS Y FINAL AUTOMÁTICO
- La campaña tiene un límite de 50 oleadas.
- Cada oleada dura exactamente 3 minutos de juego (el contador se detiene al pausar).
- El HUD muestra el tiempo restante de la oleada en formato mm:ss.
- Aparecen jefes en las oleadas 5, 10, 15, 20, 25, 30, 35, 40 y 45.
- La oleada 50 no genera jefe: al terminar sus 3 minutos, comienza una secuencia cinematográfica automática.
- Un misil balístico desciende e impacta el SU-47; se muestra la explosión y el mensaje de final de campaña.

ACTUALIZACIÓN DE AUDIO Y ARMAMENTO
- El arma 4 ahora dispara proyectiles rojos en lugar de azules.
- Se añadió un sonido de disparo tipo minigun para el arma 4.
- Se añadió música bélica instrumental original sintetizada dentro del juego; comienza con la primera interacción debido a las restricciones de audio del navegador.
