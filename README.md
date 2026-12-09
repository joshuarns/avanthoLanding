# AVANTHO — Landing

Réplica de la landing `habi.com.mx/landing/avantho/` construida con:

- **Next.js 16** (App Router, Turbopack, Cache Components) + **React 19**
- **Tailwind CSS v4** (tokens en `src/app/globals.css` con `@theme`)
- **TypeScript**
- **Server Actions** + `useActionState` + **Zod** para el formulario de contacto
- **Embla Carousel** (con autoplay) para la galería, con lightbox nativo `<dialog>`
- `next/image` para todas las fotos (AVIF/WebP automáticos, lazy loading)
- Animación de entrada con **CSS scroll-driven animations** (`animation-timeline: view()`)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Estructura

```
public/images/          Fotos e íconos descargados del sitio original
src/app/page.tsx        Composición de la página
src/app/actions.ts      Server Action del formulario (validación con Zod)
src/components/         Header, Hero (+ slideshow Ken Burns), Amenities,
                        LiveIn, Features, Gallery, Footer, BackToTop, icons
src/lib/site.ts         Datos de contacto, WhatsApp, enlaces
```

## Pendiente

- `src/app/actions.ts`: el formulario valida y registra el lead en consola; falta
  conectarlo al CRM o servicio de correo real.
- El "Aviso de Privacidad" enlaza a la página original.
