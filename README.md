# Curso de Angular

Proyecto del curso de Angular 22. Aquí se documenta lo aprendido en cada clase, a partir del historial de commits.

El resultado actual es una aplicación de autenticación para un ERP llamada **Bootcamp ERP**: inicio de sesión, registro, recuperación de contraseña y una pantalla de inicio protegida.

Generado con [Angular CLI](https://github.com/angular/angular-cli) 22.3.0. Usa Tailwind CSS 4 y PrimeNG.

## Cómo ejecutar el proyecto

Instala las dependencias:

```bash
npm install
```

### Archivos de entorno

Los archivos de `src/app/environments/` no se suben al repositorio. Para clonar y ejecutar el proyecto en otro equipo hay que crear estos archivos:

- `environments.ts`
- `environments.dev.ts`
- `environments.cert.ts`
- `environments.prod.ts`

Cada uno debe seguir esta estructura:

```ts
export const environment = {
  production: false,
  apiUrl: 'URL_DE_LA_API',
  secretKey: 'CLAVE_DE_CIFRADO',
};
```

### Comandos útiles

| Comando | Uso |
| --- | --- |
| `npm start` | Ejecuta la aplicación en desarrollo |
| `npm run dev` | Ejecuta la configuración de desarrollo |
| `npm run cert` | Ejecuta la configuración de certificación |
| `npm run prod` | Ejecuta la configuración de producción |
| `npm run build` | Genera la compilación de producción |
| `npm test` | Ejecuta las pruebas unitarias |

## Estructura actual

```text
src/app/
├── environments/        Configuración por entorno (fuera de Git)
├── modules/
│   ├── auth/
│   │   ├── interfaces/  Modelos de datos de autenticación
│   │   ├── pages/       Login, registro y recuperación
│   │   └── services/    Comunicación con la API
│   └── home/            Pantalla de inicio
└── shared/
    ├── components/      Botón, input, toast y página no encontrada
    ├── guards/          Protección de rutas
    ├── interfaces/      Modelos compartidos
    └── services/        Formularios, toasts y almacenamiento
```

## Flujo de autenticación

1. El usuario completa el formulario reactivo de login o registro.
2. `InputBootcamp` muestra los errores con ayuda de `FormUtils`.
3. `AuthService` envía los datos a la API.
4. `ToastBootcampService` informa el resultado.
5. Si el login es correcto, `LocalStorageService` guarda el token cifrado.
6. `authGuard` revisa ese token antes de abrir `Home`.

## Historial del curso

| Clase | Fecha | Tema principal | Commit |
| --- | --- | --- | --- |
| Inicio | 07/12/2026 | Creación del proyecto Angular | `e99c731` |
| 1 | 08/12/2026 | Rutas y carga diferida | `6015d5d` |
| 2 | 09/12/2026 | Componentes reutilizables, `@Input` y `@Output` | `24de5a2`, `0692bca` |
| 3 | 10/12/2026 | Estilos con Tailwind CSS | `7cde63a` |
| 4 | 14/12/2026 | Formularios reactivos y `ControlValueAccessor` | `7dbcb83` |
| 5 | 15/12/2026 | Servicios e inyección de dependencias | `fa729a5` |
| 6 | 16/12/2026 | PrimeNG y notificaciones toast | `c0a5931` |
| 7 | 16/12/2026 | Uso del toast en el login | `bbfeca2` |
| 8 | 19/12/2026 | Flujo de autenticación con datos locales | `b109ac9` |
| 9 | 19/12/2026 | Organización de carpetas por páginas | `add85d6` |
| 10 | 19/12/2026 | Consumo de API con `HttpClient` y alias de rutas | `1c465f0` |
| 11 | 21/12/2026 | Registro contra la API y validadores personalizados | `9b45e99` |
| 12 | 23/12/2026 | Almacenamiento cifrado del token | `75524ee` |
| 13 | 28/12/2026 | Entornos y protección de rutas con guards | `bd92888` |

### Inicio: creación del proyecto

Se generó la estructura base de una aplicación Angular 22 con componentes standalone.

- `src/main.ts` arranca la aplicación.
- `src/app/app.config.ts` reúne los proveedores globales.
- `angular.json` define cómo se compila y se sirve el proyecto.
- `package.json` contiene los scripts y las dependencias.

### Clase 1: rutas y carga diferida

Se creó el módulo de autenticación y se conectó al enrutador.

**Conceptos**

- `loadChildren` carga bajo demanda un grupo de rutas.
- `loadComponent` carga bajo demanda un componente.
- `redirectTo` y `pathMatch: 'full'` redirigen la ruta vacía.
- `<router-outlet>` es el lugar donde se dibuja la ruta activa.

**Qué se construyó**

- Ruta `/auth` en `app.routes.ts`.
- Rutas hijas `/auth/login` y `/auth/recovery-password` en `auth.routes.ts`.
- Se ajustó la resolución de módulos de TypeScript a `bundler`.

### Clase 2: componentes reutilizables

Se empezó a separar la interfaz en piezas compartidas dentro de `src/app/shared`.

**Conceptos**

- `@Input()` envía datos del componente padre al hijo.
- `@Output()` y `EventEmitter` notifican eventos del hijo al padre.
- La ruta comodín `**` atiende direcciones que no existen.
- Los componentes usados en una plantilla se declaran en el arreglo `imports`.

**Qué se construyó**

- `ButtonBootcamp`, un botón reutilizable.
- `PageNotFound`, la pantalla para rutas inexistentes.

### Clase 3: estilos con Tailwind CSS

Se integró Tailwind CSS 4 para dar estilo a los componentes.

**Conceptos**

- Configuración de Tailwind en `.postcssrc.json` y `src/styles.css`.
- Clases utilitarias directamente en las plantillas.
- `ngClass` para aplicar clases según una condición.
- Tipos de unión de TypeScript para limitar los valores permitidos.

**Qué se construyó**

- Variantes `primary`, `secondary` y `tertiary` para `ButtonBootcamp`, junto con el estado `disabled`.
- Primera versión de `InputBootcamp`.

### Clase 4: formularios reactivos

El login pasó a ser un formulario con validaciones.

**Conceptos**

- `FormGroup` agrupa los campos y `FormControl` representa cada campo.
- `Validators` define reglas como `required`, `email`, `minLength` y `maxLength`.
- `[formGroup]`, `formControlName` y `(ngSubmit)` conectan el formulario con la plantilla.
- `markAllAsTouched()` muestra los errores y `getRawValue()` obtiene los valores.
- `ControlValueAccessor` permite usar un componente propio dentro de un formulario de Angular.
- `routerLink` crea enlaces de navegación.

**Qué se construyó**

- Pantalla de login con diseño corporativo en tonos pastel.
- `InputBootcamp` compatible con formularios reactivos.

### Clase 5: servicios e inyección de dependencias

La generación de mensajes de error se movió a un servicio compartido.

**Conceptos**

- `@Injectable({ providedIn: 'root' })` crea un servicio disponible en toda la aplicación.
- `inject()` obtiene una dependencia.
- `NgControl` da acceso al control de formulario asociado a un componente.
- Las opciones `self` y `optional` limitan dónde se busca esa dependencia.
- `Router.navigate()` navega desde el código.

**Qué se construyó**

- `FormUtils`, que traduce los errores de validación a mensajes legibles.
- `InputBootcamp` detecta su control automáticamente y muestra sus propios errores.
- El script `start` ahora abre el navegador con `ng serve -o`.

### Clase 6: PrimeNG y notificaciones toast

Se agregó la librería de componentes PrimeNG.

**Conceptos**

- Configuración de PrimeNG con `providePrimeNG` y el tema Aura.
- Registro de `MessageService` en `app.config.ts`.
- Encapsular un componente de terceros dentro de uno propio.
- Separar tipos e interfaces en una carpeta `interfaces`.

**Qué se construyó**

- `ToastBootcamp`, el componente que dibuja las notificaciones.
- `ToastBootcampService`, con los métodos `info`, `success`, `warn`, `error`, `show` y `clear`.
- `ToastBootcampOptions` y `ToastBootcampSeverity`.
- La propiedad `fieldName` en `InputBootcamp` para personalizar los mensajes de error.

### Clase 7: uso del toast en el login

Se conectaron las notificaciones con el inicio de sesión.

**Conceptos**

- Responder visualmente tanto al éxito como al error.
- Sobrescribir estilos internos de componentes de terceros con `::ng-deep`.

**Qué se construyó**

- Validación de credenciales de prueba en el login.
- Corrección del color del subtítulo en los toasts.

### Clase 8: flujo de autenticación con datos locales

Se completaron las pantallas del flujo de autenticación.

**Conceptos**

- Servicios dedicados a una funcionalidad concreta.
- Persistencia básica con `localStorage`.
- Ciclo de vida `ngOnInit`.
- `ChangeDetectorRef.markForCheck()` para actualizar la vista.
- `DestroyRef` y `takeUntilDestroyed` para cancelar suscripciones.
- Controles `nonNullable` para evitar valores `null`.

**Qué se construyó**

- Pantalla de registro en `/auth/register`.
- Formulario de recuperación de contraseña.
- Pantalla `Home` en `/home`.
- `AuthUsersService`, que guardaba y validaba usuarios en `localStorage`.
- Mejoras visuales para los estados de error de `InputBootcamp`.

### Clase 9: organización por páginas

Se reorganizó el módulo de autenticación.

**Qué se construyó**

- Las pantallas se movieron a `modules/auth/pages/`.
- Se actualizaron las rutas de importación afectadas.

### Clase 10: consumo de API

El inicio de sesión empezó a usar una API real.

**Conceptos**

- `HttpClient` realiza peticiones HTTP.
- `Observable` y `subscribe` permiten manejar la respuesta con `next` y `error`.
- Interfaces genéricas como `IHTTPAPIResponse<T>` tipan las respuestas de la API.
- Los alias de `paths` en `tsconfig.json` acortan las importaciones.
- Los archivos de entorno se excluyen de Git con `.gitignore`.

**Qué se construyó**

- Método `login` que llama a `/User/LoginUser`.
- Interfaces `ILoginUser`, `ILoginUserResponse` e `IHTTPAPIResponse`.
- Alias `@shared/*` para importar desde `src/app/shared`.
- Scripts `dev` y `prod`.

### Clase 11: registro con la API y validadores personalizados

**Conceptos**

- Un validador personalizado es una función que recibe un control y devuelve `null` o un objeto de errores.
- `proxy.conf.json` redirige `/api` hacia `http://localhost:8080` durante el desarrollo.

**Qué se construyó**

- `AuthService` reemplazó a `AuthUsersService` y añadió `createUser`, que llama a `/User/CreateUser`.
- Interfaz `ICreateUser`.
- El login ahora pide un nombre de usuario.
- `validateControlCompare` comprueba que la contraseña y su confirmación coincidan.
- El formulario de registro se conectó a la API.

### Clase 12: almacenamiento cifrado del token

**Conceptos**

- Decorador `@Service()`.
- Hash SHA-256 para ocultar los nombres de las claves.
- Cifrado AES para proteger los valores.
- Genéricos en métodos, como `getItem<T>()`.

**Qué se construyó**

- `LocalStorageService`, con `setItem`, `getItem`, `removeItem` y `clear`.
- El token de sesión se guarda cifrado al iniciar sesión.
- Se instalaron `crypto-js` y `jwt-decode`. Por ahora `jwt-decode` todavía no se usa en el código.

### Clase 13: entornos y protección de rutas

**Conceptos**

- `fileReplacements` cambia el archivo de entorno según la configuración de compilación.
- Un guard funcional `CanActivateFn` decide si se puede entrar a una ruta.
- `canActivate` asocia ese guard a una ruta.

**Qué se construyó**

- Configuraciones `development`, `cert` y `production`, cada una con su archivo de entorno.
- Script `cert`.
- `authGuard`, que permite entrar a `/home` solo si existe un token guardado.
- Campo de correo electrónico en el registro.

## Recursos adicionales

- [Documentación de Angular](https://angular.dev/overview)
- [Referencia de Angular CLI](https://angular.dev/tools/cli)
