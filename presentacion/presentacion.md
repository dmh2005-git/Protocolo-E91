---
theme: default
mcp: false
title: El protocolo E91
class: p
defaults:
  class: p
fonts:
  provider: none
  sans: Segoe UI
  mono: Consolas
transition: view-transition
duration: 12min
---

<Portada />

<!--
(0:00-0:30) «¿Puede la física delatar a un espía? Al final sabrán cómo, y por qué no basta con detectar.»
-->

---
clicks: 3
---

# Shor pone fecha de caducidad <em>a RSA</em>

<Clave :step="$clicks" />

<!--
(0:30-1:10) Alice y Bob necesitan una clave común sin que Eve la copie.
[click] RSA: la protege lo lento que es factorizar con un ordenador clásico.
[click] El algoritmo de Shor lo haría rápido en un ordenador cuántico suficientemente grande.
[click] Distribución cuántica de claves: BB84 (1984) y E91 (Ekert, 1991).
-->

---
clicks: 2
---

# El singlete no fija cada resultado, <em>solo su relación</em>

<Singlete :step="$clicks" />

<!--
(1:10-2:10) Una fuente envía una partícula a Alice y otra a Bob.
[click] Midiendo los dos en la misma dirección: si Alice obtiene +1, Bob obtiene −1.
[click] En otra ronda puede salir al revés. Cada resultado es aleatorio; siempre son opuestos.
-->

---
clicks: 3
---

# Bell convirtió una discusión en un <em>experimento</em>

<Bell :step="$clicks" />

<!--
(2:10-3:30) EPR (1935): ¿llevan las partículas instrucciones ocultas, como dos guantes en dos cajas?
[click] Un modelo local sencillo: la correlación cambia en línea recta con el ángulo.
[click] La mecánica cuántica predice −cos θ.
[click] En 0° y 180° coinciden; en 45° y 135° no. Bell (1964): ningún modelo local reproduce la curva.
La recta es UN modelo local concreto, no todos. θ es el ángulo entre las dos direcciones de medida.
Si preguntan si está confirmado: tests sin lagunas en 2015; Nobel de 2022 a Clauser, Aspect y Zeilinger.
-->

---

# Cada uno elige al azar entre <em>tres ángulos</em>

<Angulos />

<!--
(3:30-4:10) Pulsar sobre los ángulos de Alice y de Bob: cambian la aguja, θ y E.
Mismo ángulo (45° y 45°, o 90° y 90°): E = −1, siempre opuestos.
Son ángulos de espín; con polarización de fotones serían la mitad.
-->

---
clicks: 4
---

# 2 de cada 9 pares dan clave y <em>4 vigilan el canal</em>

<Cribado :step="$clicks" />

<!--
(4:10-5:40) Seguir el par por el cable.
[click] Miden con ángulos al azar. [click] Anuncian solo los ángulos, por un canal autenticado.
[click] Separan: mismo ángulo = clave (Bob invierte sus bits); cuatro cruzadas = test, publican resultados; tres se descartan.
[click] Publican una muestra de la clave para estimar el error Q (esos bits se tiran), corrigen errores y amplifican la privacidad.
-->

---
clicks: 2
---

# La cuántica llega a 2√2; el realismo local, <em>a 2</em>

<Chsh :step="$clicks" />

<!--
(5:40-7:00) S = E(a₁,b₁) − E(a₁,b₃) + E(a₃,b₁) + E(a₃,b₃).
[click] Con −cos θ los cuatro términos empujan en el mismo sentido: S = −2√2.
[click] Con realismo, localidad y libre elección de ángulos, |S| ≤ 2.
-->

---
clicks: 2
---

# Espiar rompe <em>el entrelazamiento</em>

<Eve :step="$clicks" />

<!--
(7:00-8:20) [click] Eve intercepta, mide y reenvía. No puede clonar el estado.
[click] Interceptando y reenviando, |S| cae a √2. Si Eve elige la dirección al azar en todo el plano, el error medio de la clave es del 25 % (con otras direcciones cambia).
-->

---
clicks: 2
---

# Violar Bell <em>no basta</em>

<Tasa :step="$clicks" />

<!--
(8:20-10:00) Q = tasa de error de la clave (QBER). Ruido despolarizante: S = 2√2(1−2Q).
Curva discontinua: Shor–Preskill (demostrada para BB84, con dispositivos de confianza), positiva si Q < 11 %.
[click] Cota de Acín et al. (2007), sin confiar en los dispositivos, frente a ataques colectivos: se anula en Q ≈ 7,1 %.
[click] Entre 7,1 % y 14,6 % se viola CHSH, pero esa cota no garantiza ninguna clave.
La cota de Acín usa una variante de E91: Alice tiene una medida de clave alineada con una de Bob y dos de test.
Se puede pulsar sobre la gráfica para cambiar Q.
-->

---
class: p oscura
clicks: 3
---

<Final :step="$clicks" />

<!--
(10:00-11:15) Micius (Yin et al., 2020): independiente de la fuente, no de los dispositivos.
[click] [click] [click] Las tres ideas. Volver a la pregunta inicial y abrir preguntas.
Si preguntan cómo se autentica el canal: con una clave corta compartida de antemano.
Si preguntan por qué no criptografía poscuántica: es la alternativa por software, pero descansa en que un problema matemático sea difícil.
-->

---
class: p reserva
reserva: true
---

# Con un singlete puro, Eve no sabe nada

Sea $\rho_{ABE}$ el estado global, incluido el sistema de Eve, y $\rho_{AB}=|\Psi^-\rangle\langle\Psi^-|$.

Como $\rho_{AB}$ es puro, el estado global factoriza:

$$\rho_{ABE}=\rho_{AB}\otimes\rho_E$$

Por tanto la información mutua es $I(AB{:}E)=0$.

<div class="mal">Monogamia del entrelazamiento</div>

<!--
Reserva R1.
-->

---
class: p reserva
reserva: true
---

# Shor–Preskill: de entrelazamiento a BB84

1. Si Alice y Bob destilan pares de Bell casi perfectos, la clave es segura (Lo–Chau).
2. Con códigos CSS, los errores de bit y de fase se corrigen por separado.
3. La corrección de fase equivale a amplificar la privacidad: queda BB84.

Con $e_{\text{bit}}=e_{\text{fase}}=Q$ y $h$ la entropía binaria:

$$r = 1-2h(Q) > 0 \quad\text{si}\quad Q<11\,\%$$

<div class="mal">En E91 se aplica a la variante BBM92, no directamente a estos ángulos</div>

<!--
Reserva R2. h es la entropía binaria.
-->
