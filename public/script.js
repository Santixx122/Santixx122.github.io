document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('formularioFacturacion');
    const resultadoDiv = document.getElementById('resultadoFactura')
    form.addEventListener('submit',function(e){
        e.preventDefault();

        const nombre = document.getElementById('nombreCliente').value;
        const telefono = document.getElementById('telefonoCliente').value;
        const numEquipos = parseInt(document.getElementById('numeroEquipos').value);
        const diasIniciales = parseInt(document.getElementById('diaInicial').value);
        const diasAdicionales = parseInt(document.getElementById('diaAdicional').value) || 0;
        const opcionAlquiler = document.getElementById('opcionAlquiler').value;

        if (numEquipos < 2 || diasIniciales < 1 || diasAdicionales < 0){
            resultadoDiv.innerHTML = '<span style="color:red">Verifique los datos ingresados.</span>';
            return;
        }

        const VALOR_DIA = 35000;
        let totalDias = diasIniciales + diasAdicionales;
        let subtotal = numEquipos * VALOR_DIA * totalDias

        let incremento = 0;
        let descuento = 0;
        let detalles = [];

        if (opcionAlquiler === 'fuera'){
            incremento = subtotal * 0.05;
            detalles.push('Incremento por servicio fuera de la ciudad: 5%');
        }else if (opcionAlquiler === 'establecimiento'){
            descuento += subtotal * 0.05;
            detalles.push('Descuento por alquiler dentro del establecimiento: 5%');
        }
        if (diasAdicionales > 0){
            let valorDiasAdicionales = numEquipos * VALOR_DIA * diasAdicionales;
            let descuentoAdicional = valorDiasAdicionales * 0.02;
            descuento += descuentoAdicional;
            detalles.push('Descuento por dias adicionales: 2%');
        }
        let total = subtotal + incremento - descuento;

        const idCliente = 'C' + Math.floor(100000 + Math.random() * 900000);

        resultadoDiv.innerHTML = `
        <h2>Resumen de Facturacion</h2>
        <strong>Id-cliente:</strong>${idCliente}<br>
        <strong>Nombre:</strong>${nombre}<br>
        <strong>Telefono:</strong>${telefono}<br>
        <strong>Opcion de alquiler:</strong>${opcionAlquiler === 'ciudad'? 'Dentro de la ciudad' : opcionAlquiler === 'fuera'?'fuera de la ciudad' : 'Dentro del establecimiento'}<br>
        <strong>Numero de equipos:</strong>${numEquipos}<br>
        <strong>Dias iniciales:</strong>${diasIniciales}<br>
        <strong>Dias adicionales:</strong>${diasAdicionales}<br>
        <strong>Descuentos/Incrementos:</strong>
        <ul>${detalles.map(d => `<li>${d}</li>`).join('')}</ul>
        <strong>Valor total a pagar:</strong><span style="color:#198754">$${total.toLocaleString('es-CO')}</span>
        <br><br>
        <em>Este resumen puede ser enviado a tu correo electronico</em>
        <button id="btnEnviarCorreo" class="btn btn-success mt-2">Enviar por correo</button>
        `;
    });
});