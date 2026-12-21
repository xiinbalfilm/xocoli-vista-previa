# Xocoli — vista previa
Prototipo estático para revisión del cliente; no es una tienda en producción.
La portada usa HTML, CSS y JavaScript sin servidor de aplicación. El catálogo, carrito y cuenta son de demostración; no hay pagos ni pedidos reales. El boletín no está activo. El contacto abre WhatsApp.
Antes de producción: validar productos, precios, contacto, textos legales y derechos de imágenes; definir e integrar pedidos y pagos en un backend seguro y probarlos por separado.
Se revisaron sintaxis JavaScript, buscador ES y presentación en escritorio y móvil. Hay una política CSP básica. Estas pruebas no garantizan ausencia de fallos ni sustituyen una auditoría de seguridad completa.
Para ejecutar localmente: `python3 -m http.server 8000` y abrir http://127.0.0.1:8000/.
