/* Alicia Denise García Acosta 00000252402*/

// simulacion de el catalogo de productos 
let productos = {
    'laptop': {
        precio: 12000,
        nombre: 'Laptop Acer Aspire 5'
    },
    'monitor': {
        precio: 3000,
        nombre: 'Monitor LED 50 pulgadas'
    },
    'teclado': {
        precio: 800,
        nombre: 'Teclado Mecánico RGB'
    },
    'mouse': {
        precio: 450,
        nombre: 'Mouse Inalámbrico'
    }
};

// simulacion de los codigos de descuento
let descuentos = {
    'DESCUENTO10': {
        descuento: 0.10
    },
    'DESCUENTO15': {
        descuento: 0.15
    },
    'DESCUENTO20': {
        descuento: 0.20
    }
};

// Función para validar los datos del pedido
function datosValidos(pedido) {

    if (pedido.cliente === undefined || pedido.cliente.trim().length < 1) {
        console.error('El nombre del cliente es inválido.');
        return false;
    }
    let productoNombre = pedido.producto.toLowerCase();
    if (pedido.producto === undefined || !productos[productoNombre]) {
        console.error(`El producto no existe en el catálogo.`);
        return false;
    }
    if (pedido.cantidad === undefined || pedido.cantidad <= 0 || (pedido.cantidad % 1 !== 0)) {
        console.error('La cantidad debe ser un número entero positivo.');
        return false;
    }

    if (!descuentos[pedido.promocion]) {
        console.warn(`Código de promoción no reconocido.`);
        pedido.promocion = undefined;
    }

    return true;
};

// Función para aplicar el descuento
function aplicarDescuento(subtotalCalculado, codigoDescuento) {
    if (!descuentos[codigoDescuento]) {
        console.error(`Código de promoción no reconocido.`);
        return null;
    }

    let cantidadDescuento = subtotalCalculado * descuentos[codigoDescuento].descuento;
    return subtotalCalculado - cantidadDescuento;
};

// Función para procesar el pedido completo
function procesarOrden(pedido) {

    console.log(`\nProcesando pedido para el cliente: ${pedido.cliente}`);

    // Validar datos del pedido
    if (!datosValidos(pedido)) {
        return null;
    }

    // Función flecha para calcular el subtotal
    let calcularSubtotal = (nombreProducto, cantidad) => {
        let producto = productos[nombreProducto];
        return producto.precio * parseFloat(cantidad);
    };

    // Calcular subtotal y total
    let subtotal = calcularSubtotal(pedido.producto, pedido.cantidad);
    let total = subtotal;

    // Aplicar descuento si hay código de promoción
    if (pedido.promocion !== undefined) {
        total = aplicarDescuento(subtotal, pedido.promocion);
    }

    // Función flecha para determinar el tipo de pedido
    let determinarTipoPedido = (totalPagar) => {
        if (totalPagar < 500) {
            return 'Pedido de bajo valor';
        }
        if (totalPagar >= 500 && totalPagar < 10000) {
            return 'Pedido Regular';
        }
        if (totalPagar >= 10000) {
            return 'Pedido de alto valor';
        }
    };

    // Obtener detalles del producto
    let detallesProducto = productos[pedido.producto];

    // Generar reporte del pedido
    let reporte = {
        cliente: pedido.cliente,
        producto: detallesProducto.nombre,
        cantidad: pedido.cantidad,
        precioUnitario: detallesProducto.precio,
        subtotal: subtotal,
        descuentoAplicado: (pedido.promocion !== undefined) ? (descuentos[pedido.promocion].descuento * 100) + '%' : 0 + '%',
        totalPagar: total,
        tipoPedido: determinarTipoPedido(total)
    };

    // Mostrar reporte en consola
    console.log("-----------------------------------------");
    console.log(`Cliente: ${reporte.cliente}`);
    console.log(`Producto: ${reporte.producto}`);
    console.log(`Cantidad: ${reporte.cantidad}`);
    console.log(`Precio unitario: $${reporte.precioUnitario}`);
    console.log(`Subtotal: $${reporte.subtotal}`);
    console.log(`Descuento aplicado: ${reporte.descuentoAplicado}`);
    console.log(`Total final: $${reporte.totalPagar}`);
    console.log(`${reporte.tipoPedido}`);
    console.log("-----------------------------------------");
};

// Pruebas 

// Pedido de alto valor con descuento 
let pedido1 = {
    cliente: 'María López',
    producto: 'laptop',
    cantidad: 2,
    promocion: 'DESCUENTO10'
};
procesarOrden(pedido1);

// Pedido Regular sin Promoción 
let pedido2 = {
    cliente: 'Pedro Gómez',
    producto: 'monitor',
    cantidad: 2
};
procesarOrden(pedido2);

// Pedido de bajo valor con 20% de descuento
let pedido3 = {
    cliente: 'Maria Fernandez',
    producto: 'mouse',
    cantidad: 1,
    promocion: 'DESCUENTO20'
};
procesarOrden(pedido3);

// Pedido Inválido (Producto no existe)
let pedido4 = {
    cliente: 'Javier Ruíz',
    producto: 'tablet',
    cantidad: 1
};
procesarOrden(pedido4);

// Pedido Inválido (cliente vacío)
let pedido5 = {
    producto: 'laptop',
    cantidad: 1,
    promocion: 'DESCUENTO30'
};
procesarOrden(pedido5);

// Pedido Inválido (cantidad invalida)
let pedido6 = {
    cliente: 'Sofia Martinez',
    producto: 'laptop',
    cantidad: -1,
    promocion: 'DESCUENTO30'
};
procesarOrden(pedido6);