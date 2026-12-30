---
title: "[TODO: Título del post — ej. De LSTM diario a hidrología horaria multi-escala en CAMELS-DE-1h]"
description: "[TODO: Resumen en 1-2 frases del objetivo, experimentos y hallazgo principal]"
pubDatetime: 2026-12-14T14:00:00Z
lang: "es"
tags: ["hydrology", "deep-learning", "lstm", "camels-de", "msc-thesis"]
featured: true
draft: true
---

<!--
Guía de uso de este esqueleto:
- Redacta cada sección con tus propias palabras respondiendo las preguntas guía.
- Reemplaza los bloques [TABLA ...] y [FIGURA ...] por tus tablas Markdown e imágenes en src/assets/images/.
- Cuando estés listo para publicar, cambia `draft: true` a `draft: false`.
-->

## 1. Motivación y problema científico

<!-- Preguntas guía:
- ¿Por qué el paso diario no es suficiente para pronosticar crecidas súbitas (flash floods) en cuencas pequeñas y medianas?
- ¿Cuál es el cuello de botella al pasar una LSTM estándar a paso horario (memoria anual de 8,760 h vs. costo computacional y gradiente)?
- ¿Cómo encaja esta baseline histórica dentro del objetivo general de tu tesis (pronósticos operativos multi-resolución y downscaling de precipitación)?
-->

## 2. Datos y protocolo experimental (cero fuga de datos)

<!-- Preguntas guía:
- ¿Qué criterios físicos/climáticos usaste para muestrear las 100 cuencas diarias (Bloque 1) y las 35 cuencas horarias (Bloque 2) de CAMELS-DE-1h?
- ¿Cuál es la partición temporal exacta (train 2001–2010, val 2011–2013, test 2014–2018) y cómo garantizas cero fuga de datos (z-score y s_b calculados solo en train, enmascaramiento de NaN)?
- ¿Por qué reportas mediana e IQR por cuenca en lugar de apoyarte únicamente en la media?
-->

> **[TABLA 1 — PLACEHOLDER]:** Matriz de los 8 experimentos (`E1`, `E1b`, `E2`, `E3`, `E4-168h`, `E4-336h`, `E5`, `E6a`, `E6b`) con bloque, resolución, longitud de secuencia, uso de atributos estáticos y función de pérdida.

## 3. Bloque 1 (Diario, 100 cuencas): fundamentos de la LSTM regional

### 3.1 Aporte de los atributos estáticos (`E1` vs. `E2`)

<!-- Preguntas guía:
- ¿Cuánto cae el NSE mediano al eliminar los atributos físicos de cuenca?
- ¿En qué tipo de cuencas se observa la mayor pérdida de desempeño?
-->

### 3.2 Pérdida `NSE*` frente a `MSE` (`E1` vs. `E3`)

<!-- Preguntas guía:
- ¿Por qué el MSE favorece a las cuencas con mayor caudal/varianza?
- ¿Qué tendencia muestra ΔNSE (E1 − E3) en función del caudal medio o del área de cuenca?
-->

### 3.3 `LSTM` estándar frente a `EA-LSTM` (`E1` vs. `E1b`)

<!-- Preguntas guía:
- ¿Hubo diferencias relevantes en precisión predictiva entre E1 y E1b?
- ¿Qué agrupamientos hidrológicos aparecen al proyectar la compuerta estática i en 2D (PCA)?
-->

> **[FIGURA 1 — PLACEHOLDER]:** Curvas CDF de NSE en Test (2014–2018) comparando `E1`, `E1b`, `E2` y `E3`.

> **[FIGURA 2 — PLACEHOLDER]:** Diagrama de dispersión de ΔNSE (`E1 − E3`) frente a caudal medio / área de cuenca.

> **[FIGURA 3 — PLACEHOLDER]:** Proyección PCA 2D de las activaciones de la compuerta estática `i` (`E1b`) coloreada por aridez o elevación.

## 4. Bloque 2 (Horario, 35 cuencas): salto de escala y memoria anual

### 4.1 Ventana horaria corta (`E4`: 168 h y 336 h) vs. modelo diario (`E5`)

<!-- Preguntas guía:
- ¿Qué gana y qué pierde una LSTM horaria con ventana de 7–14 días frente al modelo diario en las mismas 35 cuencas?
- ¿Dónde se evidencia la falta de memoria estacional (humedad antecedente, nieve, flujo base)?
-->

### 4.2 Arquitecturas multi-escala de 1 año (`E6a MF-LSTM` vs. `E6b MTS-LSTM`)

<!-- Preguntas guía:
- ¿Cómo comprime cada arquitectura 1 año (8,760 h) para conservar memoria estacional y respuesta rápida?
- ¿Cuál logra mejor equilibrio entre NSE, KGE, FHV, FLV y Δt_peak?
-->

### 4.3 Desempeño en eventos extremos

<!-- Preguntas guía:
- En las crecidas más intensas del periodo Test (2014–2018), ¿cómo cambian la magnitud del pico (FHV) y el desfase temporal (Δt_peak) entre E4, E5, E6a y E6b?
- ¿Qué patrones de error persisten en cuencas rápidas?
-->

> **[TABLA 2 — PLACEHOLDER]:** Métricas en Test (mediana e IQR de NSE, KGE, FHV, FLV y Δt_peak) para `E4-168h`, `E4-336h`, `E5`, `E6a` y `E6b`.

> **[FIGURA 4 — PLACEHOLDER]:** Curvas CDF de NSE y KGE comparando los modelos horarios (`E4-168h`, `E4-336h`, `E6a`, `E6b`).

> **[FIGURA 5 — PLACEHOLDER]:** Hidrogramas de 2–3 eventos extremos en cuencas rápidas (observado vs. `E4` vs. `E6a` vs. `E6b`).

## 5. Limitaciones y próximos pasos hacia la tesis

<!-- Preguntas guía:
- Partición espacial (cuencas no vistas): ¿Qué pregunta científica responde evaluar en cuencas fuera de muestra (PUB) y qué hipótesis tienes?
- Consistencia multi-escala en MTS-LSTM: ¿Qué aporta añadir la segunda cabeza diaria y la pérdida de consistencia cruzada en E6b?
- De simulación histórica a pronóstico operativo: dado que CAMELS-DE-1h ya ofrece una MF-LSTM de referencia histórica, ¿por qué el siguiente paso es acoplar pronósticos multi-resolución (AIFS/IFS/ICON), estudiar el domain shift y evaluar si el downscaling probabilístico de precipitación mejora el caudal horario?
-->

> **[FIGURA 6 — PLACEHOLDER (opcional)]:** Diagrama conceptual del pipeline de tesis: pronósticos globales (AIFS/IFS) → downscaling probabilístico de precipitación → MF/MTS-LSTM → caudal horario.
