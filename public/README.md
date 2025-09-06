# ALQUIPC - Sistema de Facturación de Alquiler de Equipos

## Descripción
Este aplicativo permite a la empresa ALQUIPC gestionar la facturación de sus servicios de alquiler de equipos de cómputo(portátiles) por días. El sistema calcula el valor total a pagar por el cliente, aplicando reglas de negocio como incrementos, descuentos y validaciones.

## Instrucciones de instalación
1. Descarga o copia los archivos del proyecto en una carpeta local.
2. No requiere instalación de software adicional.
3. Abre el archivo `index.html` en cualquier navegador web de tu preferencia (Chrome, Edge, Firefox  o otro navegador web moderno).

## Instrucciones de uso
1. Llena el formulario con los datos solicitados:
   - Nombre (solo letras)
   - Teléfono (10 dígitos)
   - Número de equipos a alquilar (mínimo 2, máximo 999)
   - Días iniciales y adicionales de alquiler
   - Opción de alquiler (dentro de la ciudad, fuera de la ciudad o dentro del establecimiento)
2. Haz clic en "Calcular Factura".
3. Revisa el resumen de facturación que aparece abajo.
4. (proximamente)Si lo deseas, puedes enviar el resumen por correo electrónico usando el botón correspondiente.

## Reglas de negocio
- Valor por día de alquiler por equipo: $35.000
- Incremento del 5% si el alquiler es fuera de la ciudad
- Descuento del 5% si el alquiler es dentro del establecimiento
- Descuento del 2% por cada día adicional
- Validaciones para evitar datos erróneos (números en nombre, equipos fuera de rango, etc.)

## Tecnologías usadas
- HTML5
- CSS3
- Bootstrap 5
- JavaScript


