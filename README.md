# Dashboard en Tiempo Real

Un dashboard interactivo que muestra métricas de negocio en tiempo real con actualizaciones automáticas y visualizaciones dinámicas.

## 🌐 Demo en Vivo

**[Ver Dashboard en Funcionamiento →](https://dashboard-usuarios-activos.netlify.app/)**

## 🚀 Características

- **Métricas en tiempo real**: Monitoreo continuo de usuarios activos, ingresos y tasa de abandono (churn)
- **Visualizaciones dinámicas**: Gráficos de líneas interactivos con Chart.js
- **Sistema de alertas**: Indicadores visuales basados en umbrales configurables
- **Responsive design**: Interfaz adaptable construida con Tailwind CSS
- **Arquitectura moderna**: React 19 + TypeScript + Vite con SWC
- **Estado global**: Gestión eficiente con Zustand
- **Validación robusta**: Esquemas Zod para type safety
- **Mocking inteligente**: MSW para desarrollo sin backend

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** - Framework de UI con las últimas características
- **TypeScript** - Tipado estático para mayor robustez
- **Vite** - Build tool ultrarrápido con HMR
- **Tailwind CSS 4** - Framework de utilidades CSS
- **Zustand** - Gestión de estado ligera y eficiente
- **Chart.js + react-chartjs-2** - Visualizaciones de datos
- **Zod** - Validación y parsing de esquemas

### Desarrollo y Testing
- **ESLint** - Linting con configuración estricta
- **MSW (Mock Service Worker)** - Mocking de APIs
- **TypeScript strict mode** - Máxima seguridad de tipos

### Deployment
- **Netlify** - Hosting y funciones serverless
- **Netlify Functions** - API endpoints para producción

## 📊 Métricas Monitoreadas

1. **Usuarios Activos**: Número de usuarios conectados en tiempo real
2. **Ingresos (ARS)**: Flujo de ingresos con formateo de moneda argentina
3. **Tasa de Abandono (Churn)**: Porcentaje de usuarios que abandonan el servicio
4. **Alertas Inteligentes**: Sistema de umbrales configurables (warn: 3%, critical: 5%)

## 🏗️ Arquitectura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── AlertBadge.tsx  # Indicadores de estado con severidad
│   ├── KPICard.tsx     # Tarjetas de métricas principales
│   ├── LineChart.tsx   # Gráfico de líneas con Chart.js
│   └── Spinner.tsx     # Indicador de carga
├── layouts/
│   └── Layout.tsx      # Layout principal de la aplicación
├── mocks/
│   ├── browser.ts      # Configuración MSW para desarrollo
│   └── handlers.ts     # Handlers de API mock con datos simulados
├── schemas/
│   └── metrics-schema.ts # Esquemas Zod para validación
├── services/
│   └── MetricsServices.ts # Servicio de polling y fetch de métricas
├── stores/
│   ├── metricsSlice.ts # Store de métricas con Zustand
│   └── settingsSlice.ts # Store de configuración persistente
└── views/
    └── IndexPage.tsx   # Página principal del dashboard
```

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Configuración Local

```bash
# Clonar el repositorio
git clone <repository-url>
cd dashboard-realtime

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El dashboard estará disponible en `http://localhost:5173`

### Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo con HMR
npm run build    # Build de producción
npm run preview  # Preview del build de producción
npm run lint     # Linting con ESLint
```

## ⚙️ Configuración

### Variables de Entorno

```bash
# .env.local
VITE_API_BASE=/.netlify/functions  # Base URL para APIs en producción
```

### Configuración de Métricas

El dashboard permite configurar:
- **Intervalo de polling**: 3-30 segundos (default: 5s)
- **Ventana de tiempo**: 15min, 1h, 24h (default: 15min)
- **Umbrales de churn**: Warn y Critical (default: 3% y 5%)
- **Moneda**: ARS (configurable para futuras expansiones)

## 🔄 Flujo de Datos

1. **Polling Service** realiza peticiones HTTP cada 5 segundos
2. **MSW** intercepta las peticiones en desarrollo y simula datos realistas
3. **Zustand Store** actualiza el estado global con nuevas métricas
4. **React Components** se re-renderizan automáticamente
5. **Chart.js** actualiza las visualizaciones de forma fluida

## 📈 Características Técnicas

### Optimizaciones de Performance
- **Memoización** de formatters y cálculos costosos
- **Lazy loading** preparado para futuras rutas
- **Gestión eficiente** de memoria en el store de métricas
- **Debouncing** automático en actualizaciones de estado

### Type Safety
- **Esquemas Zod** para validación runtime
- **TypeScript strict** para máxima seguridad
- **Tipos inferidos** automáticamente desde esquemas

### Accesibilidad
- **aria-live** para anuncios de cambios de estado
- **Semantic HTML** en todos los componentes
- **Focus management** en elementos interactivos

## 🚀 Deployment

### Netlify (Recomendado)

```bash
# Build y deploy automático
npm run build

# O usando Netlify CLI
netlify deploy --prod
```

### Configuración Netlify

El proyecto incluye `netlify.toml` con:
- Redirects para SPA
- Headers de seguridad
- Configuración de funciones serverless
- Variables de entorno automáticas

## 🔮 Roadmap

- [ ] Configuración de umbrales desde UI
- [ ] Exportación de datos históricos
- [ ] Notificaciones push para alertas críticas
- [ ] Dashboard multi-tenant
- [ ] Métricas adicionales (conversión, retención)
- [ ] Modo offline con sincronización

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-metrica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva métrica'`)
4. Push a la rama (`git push origin feature/nueva-metrica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---
