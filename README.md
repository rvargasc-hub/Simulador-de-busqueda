# 🔍 Simulador de Búsqueda

Este proyecto es una herramienta interactiva diseñada para visualizar y comparar la eficiencia de los cuatro algoritmos fundamentales de búsqueda en ciencias de la computación. 

Desarrollado para el curso de **Algoritmos y Estructuras de Datos I**.

##  Características del Dashboard
- **Interfaz Horizontal:** Diseño optimizado para visualizar datos y gráficas simultáneamente.
- **Conteo de Iteraciones:** Muestra cuántos pasos le toma a cada algoritmo encontrar (o no) un número.
- **Gráfica de Rendimiento:** Renderizado en tiempo real usando el API de Canvas de HTML5.
- **Pre-procesamiento:** Ordenamiento automático de datos para garantizar la validez de las búsquedas logarítmicas.

##  Algoritmos Implementados

| Algoritmo | Complejidad | Ideal para... |
| :--- | :--- | :--- |
| **Búsqueda Lineal** | $O(n)$ | Arreglos desordenados o pequeños. |
| **Búsqueda Binaria** | $O(\log n)$ | Arreglos ordenados (divide y vencerás). |
| **Búsqueda Exponencial** | $O(\log n)$ | Arreglos infinitos o de tamaño desconocido. |
| **Búsqueda por Interpolación** | $O(\log \log n)$ | Datos ordenados y distribuidos uniformemente. |

##  Tecnologías Usadas
- **HTML5:** Estructura semántica y elemento Canvas.
- **CSS3:** Layout moderno utilizando **Flexbox**.
- **JavaScript (ES6):** Motor lógico de los algoritmos y renderizado gráfico.
- **C++ (Referencia):** Lógica original para validación de tipos y precisión.

##  Estructura del Repositorio
- `index.html`: Punto de entrada de la aplicación.
- `style.css`: Estilos para el diseño horizontal y responsivo.
- `script.js`: Implementación de los algoritmos y lógica de visualización.
- `busqueda.cpp`: Código fuente original en C++.

##  Instrucciones de Uso
1. Abre el archivo `index.html` en cualquier navegador moderno.
2. Ingresa una lista de números separados por comas.
3. Ingresa el número que deseas localizar.
4. Selecciona un algoritmo para ver los resultados y la comparativa de iteraciones.

---
*Desarrollado con ❤️ para la Facultad de Ingeniería de Sistemas de la UNAP.*