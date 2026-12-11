# Recepción de material

App para recibir material en obra desde el celular Android. Funciona sin internet.

- Lista rápida: material, cantidad, unidad, Bueno o Malo.
- Si llega en mal estado: cantidad devuelta, motivo y foto marcada en rojo.
- Exporta a Excel y a PDF (acta con firmas de Recibe y Entrega).
- Los datos se guardan en el teléfono (IndexedDB "recepcion-obra").

Archivos: index.html, sw.js (caché recepcion-v3, súbale el número al publicar cambios), manifest.webmanifest e íconos. ExcelJS 4.4.0 y jsPDF 2.5.1 se descargan de cdnjs la primera vez y quedan guardados para exportar sin internet.
