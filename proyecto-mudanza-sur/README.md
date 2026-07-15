# 🏡 Mi Mudanza a Valdivia - Sistema de Control de Actividades

## Descripción
Aplicación web progresiva (PWA) para controlar las actividades y tiempos de tu proyecto de mudanza al sur de Chile.

## Fases del Proyecto

### 1. 💰 Propiedad Vendida
- Contactar corredor de propiedades
- Preparar documentación legal
- Fijar precio de venta
- Publicar propiedad
- Realizar visitas con interesados
- Negociar y aceptar oferta
- Firmar escritura de compraventa

### 2. 🚚 Mudanza a Valdivia
- Cotizar empresas de mudanza
- Seleccionar qué llevar y qué vender/donar
- Comprar materiales de embalaje
- Empacar objetos personales
- Contratar servicio de mudanza
- Coordinar fecha de traslado
- Notificar cambio de domicilio

### 3. 🏠 Arriendo Temporal
- Investigar zonas para arrendar en Valdivia
- Buscar propiedades en portales inmobiliarios
- Contactar arrendadores
- Visitar propiedades disponibles
- Revisar contrato de arriendo
- Firmar contrato y pagar garantía

### 4. 🌲 Compra de Parcela (1/2 Hectárea)
- Definir presupuesto máximo
- Investigar zonas rurales cerca de Valdivia
- Contactar corredores de propiedades rurales
- Visitar parcelas disponibles
- Verificar factibilidad de construcción
- Revisar títulos y gravámenes
- Negociar precio y condiciones
- Firmar compraventa de parcela

### 5. 🏡 Construcción Cabaña SIP
- Investigar sobre paneles SIP
- Contactar proveedores de paneles SIP
- Cotizar diseño y construcción
- Seleccionar arquitecto o constructor
- Diseñar plano de cabaña
- Tramitar permisos municipales
- Preparar terreno y fundaciones
- Instalar estructura SIP
- Instalaciones eléctricas y sanitarias
- Terminaciones interiores
- Recepción final de obra

## Características

✅ **Interfaz responsive** - Funciona perfectamente en celular y desktop  
✅ **Notificaciones push** - Recordatorios de tareas pendientes  
✅ **Progreso visual** - Barras de progreso por cada fase  
✅ **Datos persistentes** - Tu información se guarda en el navegador  
✅ **Modo offline** - Funciona sin conexión (PWA)  
✅ **Agregar tareas personalizadas** - Completa las fases con tus propias actividades  

## Cómo Usar

### Opción 1: Servidor Local
```bash
cd /workspace/proyecto-mudanza-sur
python3 -m http.server 8080
```
Luego abre: `http://localhost:8080`

### Opción 2: Abrir directamente
Abre el archivo `index.html` en tu navegador.

### Para usar en tu celular:
1. Sube los archivos a un hosting gratuito (GitHub Pages, Netlify, Vercel)
2. Accede desde tu celular
3. Agrega la página a tu pantalla de inicio (se comportará como una app)
4. Activa las notificaciones cuando se solicite

## Estructura de Archivos

```
proyecto-mudanza-sur/
├── index.html      # Interfaz principal
├── app.js          # Lógica de la aplicación
├── manifest.json   # Configuración PWA
├── sw.js           # Service Worker para modo offline
└── README.md       # Este archivo
```

## Tecnologías

- HTML5 + CSS3
- JavaScript Vanilla (sin frameworks)
- localStorage para persistencia
- Notifications API para recordatorios
- Service Worker para funcionalidad offline
- Web App Manifest para instalación como PWA

## Próximos Pasos Sugeridos

1. **Personaliza las tareas** - Agrega fechas límite específicas
2. **Sube a un hosting** - GitHub Pages es gratuito y fácil
3. **Comparte el enlace** - Accede desde cualquier dispositivo
4. **Activa notificaciones** - No olvides ninguna tarea importante

---

¡Mucho éxito con tu proyecto de mudanza a Valdivia! 🌲🏡
