const inputProducto = document.getElementById('producto')
const inputPrecio = document.getElementById('precio')
const inputCantidad = document.getElementById('cantidad')
const btnAgregar = document.getElementById('btn-agregar')
const btnCalcular = document.getElementById('btn-calcular')
const btnLimpiar = document.getElementById('btn-limpiar')
const txtSubtotal = document.getElementById('subtotal')
const txtIva = document.getElementById('iva')
const txtDescuento = document.getElementById('descuento')
const txtTotal = document.getElementById('total')
const txtMensaje = document.getElementById('mensaje')
const listaProductos = document.getElementById('lista-productos')

const inputMonto = document.getElementById('monto')
const selectOperacion = document.getElementById('tipo-operacion')
const btnRealizarMovimiento = document.getElementById('btn-realizar-movimiento')
const btnLimpiarBanco = document.getElementById('btn-limpiar-banco')
const txtTotalDepositado = document.getElementById('total-depositado')
const txtTotalRetirado = document.getElementById('total-retirado')
const txtSaldoFinal = document.getElementById('saldo-final')
const txtMensajeBanco = document.getElementById('mensaje-banco')
const listaMovimientos = document.getElementById('lista-movimientos')

let productos = []
let cantidades = []
let precios = []

let movimientos = []
let saldo = 0
let totalDepositado = 0
let totalRetirado = 0

btnAgregar.addEventListener('click', function () {
    let nombreProducto = inputProducto.value
    let precio = Number(inputPrecio.value)
    let cantidad = Number(inputCantidad.value)

    if (nombreProducto === '') {
        txtMensaje.textContent = 'Ingrese el nombre del producto.'
        return
    }

    if (precio < 0) {
        txtMensaje.textContent = 'El precio no puede ser negativo.'
        return
    }

    if (cantidad > 0) {
        productos.push(nombreProducto)
        cantidades.push(cantidad)
        precios.push(precio)

        mostrarProductos()
        inputProducto.value = ''
        inputPrecio.value = '0.00'
        inputCantidad.value = 1
        txtMensaje.textContent = 'Producto agregado correctamente.'
    } else {
        txtMensaje.textContent = 'Ingrese una cantidad válida.'
    }
})

btnCalcular.addEventListener('click', function () {
    if (productos.length === 0) {
        txtMensaje.textContent = 'Primero agregue productos a la factura.'
        return
    }

    let subtotal = calcularSubtotal()
    let iva = calcularIva(subtotal)
    let descuento = calcularDescuento(subtotal)
    let total = calcularTotal(subtotal, iva, descuento)

    txtSubtotal.textContent = subtotal.toFixed(2)
    txtIva.textContent = iva.toFixed(2)
    txtDescuento.textContent = descuento.toFixed(2)
    txtTotal.textContent = total.toFixed(2)
    txtMensaje.textContent = 'Factura calculada correctamente.'
})

btnLimpiar.addEventListener('click', function () {
    productos = []
    cantidades = []
    precios = []

    txtSubtotal.textContent = '0.00'
    txtIva.textContent = '0.00'
    txtDescuento.textContent = '0.00'
    txtTotal.textContent = '0.00'
    listaProductos.textContent = ''
    txtMensaje.textContent = 'La factura se ha limpiado.'
    inputProducto.value = ''
    inputPrecio.value = '0.00'
    inputCantidad.value = 1
})

btnRealizarMovimiento.addEventListener('click', function () {
    let monto = Number(inputMonto.value)
    let operacion = selectOperacion.value

    if (validarMonto(monto) === false) {
        txtMensajeBanco.textContent = 'Ingrese un monto válido.'
        return
    }

    if (operacion === 'Retiro') {
        if (validarRetiro(monto) === false) {
            txtMensajeBanco.textContent = 'No tiene suficiente saldo para retirar.'
            return
        }

        realizarRetiro(monto)
    } else {
        realizarDeposito(monto)
    }

    registrarMovimiento(operacion, monto)
    mostrarMovimientos()
    actualizarBanco()
    inputMonto.value = '0.00'
    txtMensajeBanco.textContent = 'Movimiento realizado correctamente.'
})

btnLimpiarBanco.addEventListener('click', function () {
    movimientos = []
    saldo = 0
    totalDepositado = 0
    totalRetirado = 0

    listaMovimientos.textContent = ''
    txtTotalDepositado.textContent = '0.00'
    txtTotalRetirado.textContent = '0.00'
    txtSaldoFinal.textContent = '0.00'
    txtMensajeBanco.textContent = 'Se ha limpiado el resumen bancario.'
    inputMonto.value = '0.00'
})

function calcularSubtotal() {
    let subtotal = 0
    for (let i = 0; i < productos.length; i++) {
        subtotal = subtotal + (cantidades[i] * precios[i])
    }
    return subtotal
}

function calcularIva(subtotal) {
    let iva = subtotal * 0.15
    return iva
}

function calcularDescuento(subtotal) {
    let descuento = 0
    if (subtotal > 20) {
        descuento = subtotal * 0.05
    }
    return descuento
}

function calcularTotal(subtotal, iva, descuento) {
    let total = subtotal + iva - descuento
    return total
}

function mostrarProductos() {
    let texto = ''

    for (let i = 0; i < productos.length; i++) {
        texto = texto + productos[i] + ' - Cantidad: ' + cantidades[i] + ' - Precio: ' + precios[i] + '<br>'
    }

    listaProductos.innerHTML = texto
}

function validarMonto(monto) {
    if (monto <= 0) {
        return false
    }
    return true
}

function validarRetiro(monto) {
    if (monto > saldo) {
        return false
    }
    return true
}

function realizarDeposito(monto) {
    saldo = saldo + monto
    totalDepositado = totalDepositado + monto
}

function realizarRetiro(monto) {
    saldo = saldo - monto
    totalRetirado = totalRetirado + monto
}

function registrarMovimiento(operacion, monto) {
    movimientos.push(operacion + ': $' + monto)
}

function mostrarMovimientos() {
    let texto = ''

    for (let i = 0; i < movimientos.length; i++) {
        texto = texto + movimientos[i] + '<br>'
    }

    listaMovimientos.innerHTML = texto
}

function actualizarBanco() {
    txtTotalDepositado.textContent = totalDepositado.toFixed(2)
    txtTotalRetirado.textContent = totalRetirado.toFixed(2)
    txtSaldoFinal.textContent = saldo.toFixed(2)
}