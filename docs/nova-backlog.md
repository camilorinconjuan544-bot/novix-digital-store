# NØVA — Estudio y backlog de mejoras

## Estado actual

- Concepto **A · Mensajero de la Señal** definido y aprobado como base.
- Componente `MascotNova` con:
  - ojo-señal Ø, bolso cruzado, control holográfico, cola con señal;
  - ocho expresiones (`smile`, `neutral`, `wink`, `surprised`, `thinking`, `celebrate`, `tired`, `smirk`);
  - poses (`hero`, `wave`, `point`, `loading`, `support`) y vista trasera (`back`);
  - recorte de cabeza por `viewBox` para hojas de expresión.
- Hojas: `/preview/concepto-a`, `/preview/poses`, `/preview/turnaround`, `/preview/marca`.
- Documentos: `nova-study.md`, `nova-concepts.md`, `nova-brief.md`, `nova-moodboard.md`.

## Estudio: qué funciona

1. **Concepto claro:** mensajero que reparte entretenimiento.
2. **Marca anatómica:** la Ø es el ojo derecho, no un sticker.
3. **Prop signature:** control holográfico + bolso.
4. **Color dueño:** magenta `#FF2E9A` diferencia del neón genérico.
5. **Silueta asimétrica:** bolso, cola, control, muesca en la oreja.
6. **Sistema de expresiones:** seis estados reutilizables.
7. **Hoja de producción:** rol, modos, regla de marca, props y lockup.

## Estudio: qué todavía se lee vector / IA

1. **Sombreado plano en grandes áreas** (piernas, brazos, chaqueta).
2. **Cuerpo simple**: brazos y piernas tubulares, poca anatomía.
3. **Pose estática**: no hay peso ni dirección; el gesto no cuenta una acción.
4. **Falta de textura a escala de cuerpo**: el pelaje se ve en la cabeza y la cola, no en el resto.
5. **Fondo simple**: anillo, rejilla y skyline; falta profundidad atmosférica.
6. **Props planos**: el bolso y el control funcionan, pero no tienen volumen.
7. **Sin turnaround**: no hay frente, 3/4, perfil y espalda.
8. **Sin rig**: la animación es básica (respirar, parpadear, cola).
9. **La hoja es una base**, no un render final.

## Backlog priorizado

### P0 — Ejecución profesional (impacto alto, esfuerzo alto)

- [x] **Turnaround vectorial de trabajo**: frente, 3/4, perfil y espalda (`/preview/turnaround`).
- [ ] **Render 3D estilizado** o ilustración pintada con volumen, textura y luz.
- [x] **Poses base**: hero, bienvenida, señal, carga y guardián (`/preview/poses`).
- [x] **Poses 404 y promo**: en `/preview/poses` y en `not-found.tsx`.
- [x] **Expresiones**: ocho estados (seis base + cansado + pícaro).
- [x] **Rig básico**: idle, parpadeo, cola, saludo, señal, carga y guardián.
- [ ] **Rig avanzado**: IK, pesos y secondary motion.

> Las vistas 3/4 y perfil del turnaround son una aproximación vectorial con perspectiva. El
> turnaround final se entrega en 3D o ilustración pintada, con la misma anatomía y props.

### P1 — Sistema de marca (impacto alto, esfuerzo medio)

- **Lockups**: horizontal, vertical, isotipo, social.
- **Set de stickers/emojis** para WhatsApp.
- **Favicon y avatar** (cabeza + Ø).
- **Reglas de uso**: tamaños mínimos, fondos, monocromo, no deformar.
- **Paleta documentada** con tokens.

### P2 — Integración en la tienda (impacto medio, esfuerzo medio)

- **Hero** con la mascota y el control holográfico.
- **Checkout**: modo Guardián (confianza).
- **Soporte**: modo Guardián con bastón/escudo.
- **404 y carga**: modo Mensajero con paquete.
- **Redes**: plantillas de post/story.

### P3 — Pulido (impacto medio, esfuerzo bajo)

- **Sombras y luces** más finas (oclusión, rebote, rim).
- **Textura** de tela y pelaje en cuerpo completo.
- **Fondo** con niebla, luces volumétricas y profundidad.
- **Color grading** y viñeta.
- **Accesibilidad**: `prefers-reduced-motion`, alt text, contraste.

## Criterios de aceptación

- La silueta se lee en negro y a 32 px.
- La Ø es anatomía o herramienta, no calcomanía.
- El color dueño (magenta) se reconoce sin el wordmark.
- Hay un prop y una acción que cuentan el rol.
- El set de expresiones y poses cubre hero, checkout, soporte y 404.
- El sistema funciona en SVG, PNG y 3D.

## Siguiente paso recomendado

1. Validar la hoja actual como base.
2. Contratar/encargar **P0** (turnaround + render + poses + rig).
3. Producir **P1** en paralelo (lockups, stickers, favicon).
4. Integrar **P2** cuando los assets estén aprobados.
5. Cerrar con **P3** de pulido.
