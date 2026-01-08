# No-Show Killer

Demo de sistema de reservas inteligente que reduce ausencias mediante risk scoring, confirmaciones automatizadas y gestión de waitlist.

## Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Lucide React (iconos)
- Vitest (testing)

## Características

### 1. Risk Scoring Automático

- Análisis de riesgo 0-100 para cada reserva
- Factores visibles: historial cliente, timing, confirmación
- Clasificación: bajo/medio/alto riesgo
- Recomendaciones automáticas de acciones

### 2. Dashboard Operacional

- Vista de agenda del día
- Estados de reservas (confirmadas/pendientes/alto riesgo)
- Acciones rápidas (recordatorios, confirmaciones)
- Métricas en tiempo real

### 3. Flujos de Confirmación

- Confirmación inmediata post-reserva
- Recordatorio 24h antes
- Recordatorio 2h antes
- Recontacto si sin confirmar
- Activación automática de waitlist

### 4. Waitlist Inteligente

- Priorización por lealtad y historial
- Matching de preferencias (fecha/hora/servicio)
- Notificaciones automáticas al liberarse espacios
- Gestión desde drawer lateral

## Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build
npm start

# Tests
npm test
npm run test:ui
```

## Estructura

```
/app                  - Next.js App Router pages
  /booking           - Flujo de reserva con stepper
  /dashboard         - Panel operacional
  page.tsx           - Home page
  layout.tsx         - Layout principal

/components          - Componentes React
  BookingStepper.tsx - Wizard de reserva paso a paso
  RiskMeter.tsx      - Visualización de riesgo
  RiskFactorsList.tsx - Lista de factores de riesgo
  WaitlistDrawer.tsx - Panel lateral de waitlist

/lib                 - Lógica de negocio
  /data
    mockData.ts      - Datos de demostración
  /risk
    riskEngine.ts    - Cálculo de risk score
  /waitlist
    waitlistEngine.ts - Lógica de priorización
  utils.ts           - Utilidades generales

/types              - Definiciones TypeScript
  index.ts          - Tipos del dominio

/tests              - Tests unitarios e integración
  /unit             - Tests de funciones puras
  /integration      - Tests de flujos completos
```

## Uso

### 1. Crear una reserva

1. Navega a `/booking`
2. Sigue el wizard (servicio → fecha → hora → contacto)
3. Revisa el análisis de riesgo automático
4. Observa recomendaciones según el nivel de riesgo

### 2. Dashboard operacional

1. Navega a `/dashboard`
2. Visualiza reservas del día
3. Identifica reservas de alto riesgo
4. Ejecuta acciones recomendadas
5. Gestiona waitlist desde el panel lateral

### 3. Ejecutar tests

```bash
# Todos los tests
npm test

# Tests específicos
npm test riskEngine
npm test waitlistEngine

# Con UI
npm run test:ui

# Con coverage
npm run test:coverage
```

## Datos de Demostración

El proyecto incluye datos mock para demostración:

- **4 clientes** con diferentes historiales
- **4 reservas** para 08/01/2026 con distintos niveles de riesgo
- **5 servicios** (barber, clinic, restaurant)
- **2 entradas en waitlist**

Los datos están claramente marcados como MOCK en el código.

## Lógica de Negocio

### Cálculo de Risk Score

Factores considerados:

- Historial de no-shows del cliente (+25 si >30%)
- Historial perfecto (-15 si 0 no-shows)
- Cliente nuevo (+10)
- Reserva último momento (+20 si <24h)
- Depósito pagado (-20)
- Sin confirmar después de 24h (+15)
- Grupo grande (+10 si ≥6 personas)

Score final: suma de factores (clamped 0-100)

### Priorización de Waitlist

- Base: 3
- Lealtad (+1 si >10 bookings)
- Historial perfecto (+1)
- Fecha lejana (-1 si >14 días)
- Final: 1-5 (clamped)

## Documentación Adicional

- [CASE_STUDY.md](./CASE_STUDY.md) - Casos de uso y métricas
- [FAQ.md](./FAQ.md) - Objeciones comunes y respuestas

## Próximos Pasos

Para convertir este concept build en producción:

1. **Backend real**

   - Base de datos (PostgreSQL/MongoDB)
   - API REST o GraphQL
   - Autenticación y autorización

2. **Comunicaciones**

   - Integración Twilio (SMS)
   - SendGrid/Mailgun (Email)
   - WhatsApp Business API

3. **Pagos**

   - Stripe/PayPal para depósitos
   - Manejo de reembolsos automático

4. **ML/AI**

   - Entrenar modelo con datos históricos
   - Predicción más precisa
   - A/B testing de mensajes

5. **Multi-tenant**
   - Arquitectura SaaS
   - Aislamiento de datos
   - Billing por cliente

## Licencia

MIT - Concept Build para demostración

---

**Nota:** Este es un proyecto de concepto. Los datos son ficticios y los flujos están simplificados para propósitos de demostración.
# no-Show-Killer
