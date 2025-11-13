function calcular() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operacion = document.getElementById('operacion').value;
    let resultado;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('resultado-calculadora').textContent = 'Error: Ingrese números válidos';
        return;
    }

    switch (operacion) {
        case 'sumar':
            resultado = num1 + num2;
            break;
        case 'restar':
            resultado = num1 - num2;
            break;
        case 'multiplicar':
            resultado = num1 * num2;
            break;
        case 'dividir':
            if (num2 === 0) {
                resultado = 'Error: División por cero';
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            resultado = 'Operación inválida';
    }

    document.getElementById('resultado-calculadora').textContent = resultado;
}


// Usaremos una tasa de cambio fija para el ejemplo
const TASA_USD_A_DOP = 64.20; 
let esUSDADOP = true; // Variable para rastrear la dirección (TRUE: USD a DOP; FALSE: DOP a USD)

// Mostrar la tasa fija al cargar la página
document.getElementById('tasa').textContent = TASA_USD_A_DOP.toFixed(2) + ' DOP / USD';

// ------------------------------------------------------------------------
// FUNCIÓN PRINCIPAL DE CONVERSIÓN
// ------------------------------------------------------------------------
function convertirDivisa() {
    const montoOrigen = parseFloat(document.getElementById('monto-origen').value);
    const resultadoElement = document.getElementById('resultado-monto');
    let montoResultado;
    let unidadResultado;
    let tasaActual = TASA_USD_A_DOP; // 64.20

    if (isNaN(montoOrigen) || montoOrigen <= 0) {
        resultadoElement.textContent = 'Ingrese un monto válido.';
        return;
    }

    if (esUSDADOP) {
        // Conversión: USD a DOP
        montoResultado = montoOrigen * tasaActual;
        unidadResultado = 'DOP';
        
    } else {
        // Conversión: DOP a USD
        // La tasa de DOP a USD es 1 / TASA_USD_A_DOP
        montoResultado = montoOrigen / tasaActual;
        unidadResultado = 'USD';
    }
    
    // 3. Mostrar el resultado
    resultadoElement.textContent = montoResultado.toLocaleString('es-DO', { 
        style: 'currency', 
        currency: unidadResultado,
        // Usamos minimumFractionDigits: 2 para DOP y hasta 4 para USD
        minimumFractionDigits: esUSDADOP ? 2 : 4 
    });
}

// ------------------------------------------------------------------------
// FUNCIÓN PARA ALTERNAR LA DIRECCIÓN
// ------------------------------------------------------------------------
function alternarDireccion() {
    // Cambia la variable de control
    esUSDADOP = !esUSDADOP; 
    
    // Referencias a los elementos
    const btn = document.getElementById('btn-alternar');
    const label = document.getElementById('label-origen');
    const resultadoSpan = document.getElementById('resultado-monto');
    
    if (esUSDADOP) {
        // Configuración USD a DOP
        btn.textContent = 'USD ⮕ DOP';
        label.textContent = 'Monto en Dólares (USD):';
        resultadoSpan.textContent = '... DOP';
    } else {
        // Configuración DOP a USD
        btn.textContent = 'DOP ⮕ USD';
        label.textContent = 'Monto en Pesos (DOP):';
        resultadoSpan.textContent = '... USD';
    }
    
    // Opcional: Ejecutar la conversión inmediatamente con el nuevo modo
    convertirDivisa(); 
}