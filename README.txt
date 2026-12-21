AGENDA DE SERVICIOS – PWA PARA IPHONE

Esta es una versión de trabajo para probar la Agenda en el navegador.

NOVEDADES DE ESTA ITERACIÓN
- Agenda conservada, con sus servicios agrupados por categoría.
- Apartado Diferencia trasladado desde Android: diferencias de servicio, pluses, sopladora y horas extras.
- Cálculo de antigüedad por bienios y quinquenios, aplicado a las horas extras.
- Selector de categoría para las horas extras, tipo HE1/HE2/HE3 y cantidad de horas.
- Detalle de conceptos y resumen TOTAL PLUSES, TOTAL DIF. SER. y TOTAL GENERAL.
- Periodo de nómina del día 15 al 14, con cierre puntual opcional y restablecimiento del ciclo habitual.
- Selección de categoría y servicio por identificador para distinguir opciones con el mismo nombre.
- Guardado local y copia de seguridad de servicios, tablas, datos personales y cierre puntual.

IMPORTANTE
Los cálculos de diferencias utilizan la tabla 2026 incluida en el proyecto. Los servicios de otros años no se incluyen en diferencias hasta disponer de su tabla correspondiente. Antes de usar importes como comprobación definitiva de nómina, conviene contrastar algunos periodos con la aplicación Android.

PRUEBA EN ORDENADOR
1. Descomprime la carpeta.
2. Abre una terminal dentro de AgendaServiciosPWA.
3. Ejecuta: ./iniciar-prueba.sh
4. Abre http://localhost:8000

PRUEBA EN IPHONE
Para instalarla como PWA hará falta publicarla en una dirección HTTPS. De momento esta versión es para prueba local en ordenador; no está publicada.

Los datos se guardan en el almacenamiento local del navegador/dispositivo. No se sincronizan con otros operarios ni con otros móviles. Haz copias de seguridad periódicas.


Actualización Agenda iPhone v3: el selector de servicios de Agenda utiliza ahora las 38 opciones de la tabla de diferencias de servicio 2026 de Android. La categoría habitual y el año de entrada se configuran en Ajustes > Mi categoría y antigüedad en la empresa. Se ha renovado la caché para que el navegador cargue esta versión.

Actualización Diferencia PWA: se ha incorporado el informe de nómina y el cierre puntual del periodo, manteniendo el almacenamiento local de cada dispositivo.


CAMBIOS EN AJUSTES (v8)
- La importación y eliminación de tablas ya no se protegen con un PIN local. La sección informa de que solo el Administrador puede gestionar las tablas.
- La lista de tablas disponibles se muestra en modo consulta.
- Consultar atrasos queda indicado como pendiente de autorización del Administrador.
- La gestión real de administrador se conectará posteriormente al mismo Firebase y a la colección de trabajadores utilizada por Android.

Actualización v13: la interfaz identifica al Administrador como responsable de gestionar tablas oficiales y trabajadores; se elimina la referencia a Android en esos avisos.
