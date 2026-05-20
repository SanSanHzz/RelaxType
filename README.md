# RelaxType

Una aplicación web clon de **Monkeytype** para practicar mecanografía a velocidad, construida con **Laravel 13** + **Vue 3 SPA**.

---

## Descripción

RelaxType es un test de velocidad de escritura minimalista con feedback en tiempo real. Evalúa tu velocidad (WPM), precisión y consistencia mientras escribes palabras en **inglés** o **español**, con modos de tiempo cronometrado y modo zen.

---

## Características

- **Motor de escritura 100% cliente** — Sin requests al servidor mientras escribes. Reactividad inmediata.
- **Dos idiomas:** Inglés y Español, con más de 500 palabras cada uno.
- **Modos de juego:**
  - `15s`, `30s`, `60s`, `120s` predefinidos
  - `Custom` (cualquier valor entre 1 y 3600 segundos)
  - `Zen` — sin límite de tiempo, práctica continua
- **Estadísticas en vivo:** WPM, WPM bruto, precisión durante la prueba.
- **Animaciones sutiles:** Bounce en aciertos, shake en errores (desactivables).
- **Tema oscuro/claro:** Catppuccin Mocha (dark) y Latte (light).
- **Colores personalizables:** Selector de color para caracteres correctos e incorrectos.
- **Detector de teclado:** Detecta layout QWERTY, DVORAK, AZERTY, COLEMAK y factor de forma ANSI/ISO.
- **Widget multimedia:** Integración con Media Session API (YouTube/Spotify) — muestra el tema reproduciéndose y permite pausar, reanudar y saltar.
- **Historial de pruebas:** Los resultados se guardan en SQLite y se pueden consultar vía API.

---

## Tech Stack

| Capa             | Tecnología                                                       |
|------------------|------------------------------------------------------------------|
| Backend          | Laravel 13 (PHP 8.5), SQLite, Sanctum API                        |
| Frontend         | Vue 3 (Composition API, `<script setup>`), Vue Router, Pinia     |
| Build            | Vite 8, Tailwind CSS 4                                           |
| Tipografía       | Instrument Sans (interfaz), JetBrains Mono (área de escritura)   |
| APIs externas    | Media Session API (detección de reproducción multimedia)         |
| Persistencia     | SQLite (historial), localStorage (configuración de usuario)      |

---

## Estructura del proyecto

```
RelaxType/
├── app/
│   ├── Http/Controllers/Api/
│   │   ├── TypingTestController.php       # CRUD de intentos de escritura
│   │   └── UserSettingsController.php     # Gestión de preferencias de usuario
│   └── Models/
│       ├── TypingTest.php                 # Modelo de intento de escritura
│       ├── UserSetting.php                # Preferencias del usuario
│       └── User.php                       # Modelo de usuario (Sanctum + relaciones)
├── database/migrations/
│   ├── 0001_01_01_000000_create_users_table.php
│   ├── 2026_05_20_000001_create_typing_tests_table.php
│   └── 2026_05_20_000002_create_user_settings_table.php
├── resources/
│   ├── css/app.css                        # Tema Catppuccin + variables CSS
│   ├── views/app.blade.php                # Shell SPA
│   └── js/
│       ├── app.js                         # Entry point Vue 3
│       ├── layouts/AppLayout.vue          # Layout principal
│       ├── router/index.js                # / y /settings
│       ├── stores/settings.js             # Pinia store + persistencia localStorage
│       ├── composables/
│       │   ├── useTypingEngine.js         # Máquina de estados del motor de escritura
│       │   ├── useTimer.js                # Temporizador (countdown + zen)
│       │   ├── useKeyboardLayout.js       # Detección del layout del teclado
│       │   └── useMediaSession.js         # Widget de integración multimedia
│       ├── components/
│       │   ├── TypeArea.vue               # Área principal de escritura
│       │   ├── Timer.vue                  # Visualización del temporizador
│       │   ├── StatsBar.vue               # WPM, precisión, raw actuales
│       │   ├── ResultsPanel.vue           # Modal de resultados al finalizar
│       │   ├── ModeSelector.vue           # Selector de modo/tiempo
│       │   ├── LanguageToggle.vue         # EN / ES
│       │   ├── KeyboardLayout.vue         # Indicador de layout del teclado
│       │   └── MediaWidget.vue            # Controles multimedia
│       ├── views/
│       │   ├── HomeView.vue               # Página principal de mecanografía
│       │   └── SettingsView.vue           # Página de configuración
│       └── words/
│           ├── en.json                    # +500 palabras en inglés
│           └── es.json                    # +500 palabras en español
├── routes/
│   ├── web.php                            # Catch-all para SPA
│   └── api.php                            # Endpoints protegidos con Sanctum
├── package.json
├── composer.json
└── vite.config.js
```

---

## Lógica del motor de escritura

El motor (`useTypingEngine.js`) funciona 100% del lado del cliente:

1. **Generación de palabras:** Selecciona 200 palabras aleatorias del banco de palabras del idioma activo.
2. **Captura de teclas:** El input está oculto (`opacity-0`) pero siempre enfocado. Un `<div>` translúcido captura los clics para reenfocarlo.
3. **Eventos:**
   - `keydown` → maneja **Espacio** (avanza palabra) y **Backspace** (revierte carácter).
   - `input` → maneja caracteres regulares, compara contra el carácter esperado y marca `correct` / `incorrect`.
4. **Estados de carácter:** Cada carácter en el array plano `charStates` tiene un estado: `pending` → `correct` | `incorrect` | `missed`.
5. **Avance de palabra:** Al presionar Espacio se marcan como `missed` los caracteres pendientes de la palabra actual y se incrementa `wordIndex`.
6. **Finalización:** Cuando el tiempo se acaba (temporizador) o se llega al final de las palabras, se calculan las estadísticas: WPM neto, WPM bruto, precisión, duración.

---

## Instalación

### Requisitos

- PHP 8.3+
- Composer
- Node.js 20+
- npm

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/relaxtype.git
cd relaxtype

# 2. Instalar dependencias de PHP
composer install

# 3. Configurar entorno
cp .env.example .env
php artisan key:generate

# 4. Configurar base de datos (SQLite por defecto)
touch database/database.sqlite
php artisan migrate

# 5. Instalar dependencias de Node
npm install

# 6. Compilar assets
npm run build

# 7. Iniciar servidor de desarrollo
php artisan serve
# En otra terminal:
npm run dev    # HMR de Vite
```

La aplicación estará disponible en `http://localhost:8000`.

---

## API endpoints

| Método | Endpoint              | Auth       | Descripción                      |
|--------|-----------------------|------------|----------------------------------|
| GET    | `/api/user`           | Sanctum    | Usuario autenticado              |
| GET    | `/api/settings`       | Sanctum    | Preferencias del usuario         |
| PUT    | `/api/settings`       | Sanctum    | Actualizar preferencias          |
| POST   | `/api/typing-tests`   | Sanctum    | Guardar intento (autenticado)    |
| GET    | `/api/typing-tests`   | Sanctum    | Historial de intentos            |
| POST   | `/api/typing-tests/guest` | Público | Guardar intento (invitado)       |

---

## Licencia

MIT
