
// 1. Búsqueda Lineal
function busquedaLineal(a, x) {
    let iter = 0;
    for (let i = 0; i < a.length; i++) {
        iter++; // Sumamos una iteración
        if (a[i] === x) return { index: i, iterations: iter };
    }
    return { index: -1, iterations: iter };
}

// 2. Búsqueda Binaria (Ajustada para contar iteraciones)
function busquedaBinaria(a, x, low, high) {
    let iter = 0;
    while (low <= high) {
        iter++; // Sumamos una iteración
        let mid = Math.floor(low + (high - low) / 2);
        if (a[mid] === x) return { index: mid, iterations: iter };
        if (a[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    return { index: -1, iterations: iter };
}

// 3. Búsqueda Exponencial (Retorna la suma total de iteraciones)
function busquedaExponencial(a, x) {
    let iterTotales = 0;
    if (a.length === 0) return { index: -1, iterations: 0 };
    iterTotales++; // Contamos el primer chequeo a[0]
    if (a[0] === x) return { index: 0, iterations: iterTotales };
    
    let i = 1;
    while (i < a.length && a[i] <= x) {
        iterTotales++; // Sumamos una iteración de saltos
        i = i * 2;
    }
    
    // Llamamos a la Binaria y le sumamos sus iteraciones
    const binRes = busquedaBinaria(a, x, Math.floor(i / 2), Math.min(i, a.length - 1));
    return { index: binRes.index, iterations: iterTotales + binRes.iterations };
}

// 4. Búsqueda por Interpolación
function busquedaInterpolacion(a, x) {
    let iter = 0;
    let low = 0, high = a.length - 1;

    while (low <= high && x >= a[low] && x <= a[high]) {
        iter++; // Sumamos una iteración de "disparo"
        if (a[low] === a[high]) {
            return { index: (a[low] === x ? low : -1), iterations: iter };
        }

        let pos = low + Math.floor(
            ((high - low) * (x - a[low])) / (a[high] - a[low])
        );

        if (a[pos] === x) return { index: pos, iterations: iter };
        if (a[pos] < x) low = pos + 1;
        else high = pos - 1;
    }
    return { index: -1, iterations: iter };
}

//  FUNCIÓN NUEVA: DIBUJAR LA GRÁFICA DE EFICIENCIA 
function dibujarGrafica(iteraciones, n_total) {
    const canvas = document.getElementById('graficaResultados');
    if (!canvas.getContext) return; // Seguridad

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpiar lienzo anterior

    const marginLeft = 40;
    const marginTop = 40;
    const chartHeight = 100;
    const chartWidth = 320;
    const barWidth = 100;

    // Configuración de colores
    const colorIters = "#3498db"; // Azul para iteraciones
    const colorTotal = "#e74c3c"; // Rojo para total n

    // Escala (para que la barra total siempre llegue al 100% del canvas)
    const scalaY = chartHeight / n_total;

    // 1. Dibujar Barra 1: Iteraciones Reales
    const hIter = iteraciones * scalaY;
    ctx.fillStyle = colorIters;
    ctx.fillRect(marginLeft + 20, marginTop + (chartHeight - hIter), barWidth, hIter);
    
    // Texto para Iteraciones
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${iteraciones}`, marginLeft + 20 + barWidth / 2, marginTop + (chartHeight - hIter) - 10);
    ctx.font = "12px sans-serif";
    ctx.fillText("Iteraciones", marginLeft + 20 + barWidth / 2, marginTop + chartHeight + 15);

    // 2. Dibujar Barra 2: Total Elementos (n) - La referencia
    const hTotal = n_total * scalaY;
    ctx.fillStyle = colorTotal;
    ctx.fillRect(marginLeft + 20 + barWidth + 30, marginTop, barWidth, hTotal);
    
    // Texto para Total n
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(`${n_total}`, marginLeft + 20 + barWidth + 30 + barWidth / 2, marginTop - 5);
    ctx.font = "12px sans-serif";
    ctx.fillText("Total Elementos (n)", marginLeft + 20 + barWidth + 30 + barWidth / 2, marginTop + chartHeight + 15);

    // 3. Dibujar Ejes básicos
    ctx.beginPath();
    ctx.moveTo(marginLeft, marginTop);
    ctx.lineTo(marginLeft, marginTop + chartHeight);
    ctx.lineTo(marginLeft + chartWidth, marginTop + chartHeight);
    ctx.strokeStyle = "#34495e";
    ctx.stroke();
}

//  FUNCIÓN PRINCIPAL ACTUALIZADA 🕹️
function procesar(metodo) {
    const inputStr = document.getElementById('arrayInput').value;
    const target = parseInt(document.getElementById('targetInput').value);
    const resultDiv = document.getElementById('resultado');

    if (!inputStr || isNaN(target)) {
        resultDiv.innerHTML = "⚠️ Por favor, ingresa datos válidos.";
        resultDiv.style.borderColor = "#ddd";
        // Limpiar canvas si hay error
        const ctx = document.getElementById('graficaResultados').getContext('2d');
        ctx.clearRect(0, 0, 400, 150);
        return;
    }

    // Convertir y ORDENAR (Necesario para 3 de los 4 algoritmos)
    let a = inputStr.split(',').map(item => parseInt(item.trim())).sort((n1, n2) => n1 - n2);

    let res;
    if (metodo === 'lineal') res = busquedaLineal(a, target);
    if (metodo === 'binaria') res = busquedaBinaria(a, target, 0, a.length - 1);
    if (metodo === 'exponencial') res = busquedaExponencial(a, target);
    if (metodo === 'interpolacion') res = busquedaInterpolacion(a, target);

    const n = a.length;

    // Mostrar Resultados en Texto
    if (res.index !== -1) {
        resultDiv.innerHTML = `✅ <strong>${metodo.toUpperCase()}</strong>: <br> Encontrado en índice <strong>${res.index}</strong>. <br> Iteraciones: <strong>${res.iterations}</strong>. <br> <small>Arreglo usado: [${a}]</small>`;
        resultDiv.style.borderColor = "#27ae60";
    } else {
        resultDiv.innerHTML = `❌ <strong>${metodo.toUpperCase()}</strong>: <br> No existe en el arreglo. <br> Iteraciones: <strong>${res.iterations}</strong>.`;
        resultDiv.style.borderColor = "#e74c3c";
    }

    // Dibujar la gráfica
    dibujarGrafica(res.iterations, n);
}