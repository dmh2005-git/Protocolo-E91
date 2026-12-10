# Protocolo E91: distribución cuántica de claves por entrelazamiento

Trabajo de **David Martínez Heredero** y **Álvaro Justo Benito** para la asignatura Información y Criptografía Cuántica (UPM).

El protocolo E91 (Ekert, 1991) usa pares de partículas entrelazadas para repartir una clave secreta. Con una parte de las mediciones se calcula el parámetro CHSH, que delata la intervención de un espía.

## Contenido

| Archivo | Qué es |
| :--- | :--- |
| [Presentacion-E91.pdf](Presentacion-E91.pdf) | La presentación, con todos sus pasos |
| [El-Protocolo-E91.docx](El-Protocolo-E91.docx) | Trabajo escrito: fundamentos (EPR y Bell), funcionamiento, test CHSH, pruebas de seguridad, aplicaciones y bibliografía |
| [presentacion/](presentacion) | Código fuente de la presentación (Slidev, Vue y TypeScript) |

## Presentación interactiva

El PDF se puede ver directamente. Para la versión animada, con [Node.js](https://nodejs.org) instalado:

```bash
cd presentacion
npm install
npx slidev presentacion.md --open
```

La presentación es un apoyo visual y resume algunos puntos; el desarrollo completo está en el trabajo escrito.
