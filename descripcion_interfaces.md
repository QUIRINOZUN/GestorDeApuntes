# Descripción de Interfaces y Estructura de Base de Datos

## 1. Login y Registro

### Componentes Angular

#### 1. LoginComponent
- **Propiedades:**
  - username: string
  - password: string
  - errorMessage: string
  - loading: boolean
- **Métodos:**
  - login(): Envía las credenciales al backend y gestiona la respuesta (autorizado, en espera, denegado).
  - goToRegister(): Navega al componente de registro.

#### 2. RegisterComponent
- **Propiedades:**
  - username: string
  - email: string
  - password: string
  - confirmPassword: string
  - errorMessage: string
  - successMessage: string
  - loading: boolean
- **Métodos:**
  - register(): Envía los datos al backend para crear un nuevo usuario.
  - goToLogin(): Navega al componente de login.

### Servicio Angular

#### AuthService
- **Métodos:**
  - login(username: string, password: string): Observable<any>
  - register(username: string, email: string, password: string): Observable<any>

### Rutas (app-routing.module.ts)
- /login → LoginComponent
- /register → RegisterComponent

### Estructura de Base de Datos (MySQL)

```sql
CREATE DATABASE gestor_academico;
USE gestor_academico;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('usuario', 'admin') DEFAULT 'usuario',
    acceso ENUM('autorizado', 'en_espera', 'denegado') DEFAULT 'en_espera',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

¿Listo para que genere el código de los componentes y servicios para login y registro? Cuando confirmes, continúo con la generación del código Angular y el backend PHP para estas funciones.