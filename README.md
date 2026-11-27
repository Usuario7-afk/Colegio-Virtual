# Colegio Virtual - Sistema de gestión de cursos y usuarios

Proyecto final - Desarrollo de Interfaces 3.

Es una aplicación web SPA hecha en Angular que consume una API REST hecha con Spring Boot y MySQL. Tiene login con JWT y tres tipos de usuario:

- Administrador: registra, consulta, edita y da de baja usuarios, secciones, cursos, asignaciones de cursos a profesores y matrículas.

- Profesor: ve los cursos que tiene asignados, los alumnos de cada curso y registra sus notas (máximo 3 por alumno, con promedio ponderado).

- Estudiante: ve sus cursos y sus notas con el promedio de cada curso.

## Estructura de carpetas

```
Proyecto-Final/
  backend/     
    controller/  repositorio/  service/  model/  dto/  seguridad/
  frontend/    aplicación Angular
    src/app/core/      guards, interceptores, servicios y modelos
    src/app/shared/    navbar, sidebar, modal, mensajes, 404, pipes, directivas y validadores
    src/app/auth/      login
    src/app/dashboard/ inicio con un panel distinto por rol
    src/app/usuarios/  cursos/  secciones/  matriculas/  asignaciones/   (administrador)
    src/app/notas/     (profesor)
    src/app/mis-cursos/  mis-notas/   (estudiante)
```

## 3. Ejecutar el backend

Desde la carpeta `backend`:

```
cd backend
mvnw spring-boot:run
.\mvnw spring-boot:run (Alternativa)
```

## 4. Ejecutar el frontend

En otra terminal, desde la carpeta `frontend`:

```
cd frontend
npm install
ng serve - npm start
```

Luego abrir http://localhost:4200 en el navegador. El backend tiene que estar encendido.

Para compilar la versión final: `ng build`

## Puertos

|        Parte        |Puerto|

Backend (Spring Boot) | 9090 |
Frontend (Angular)    | 4200 |
MySQL                 | 3306 |

## Usuarios de prueba

|    Rol      |         Correo            | Contraseña |

Administrador |  admin@colegio.edu.pe     | Admin123   |
Profesor      |  jperez@colegio.edu.pe    | Docente123 |
Profesor      |  msalazar@colegio.edu.pe  | Docente123 |
Estudiante    |  ltorres@colegio.edu.pe   | Alumno123  |
Estudiante    |  dramos@colegio.edu.pe    | Alumno123  |
Estudiante    |  vcastro@colegio.edu.pe   | Alumno123  |
Estudiante    |  mhuaman@colegio.edu.pe   | Alumno123  |


## Problemas comunes

- **No carga nada y sale "No se pudo conectar con el servidor"**: el backend no está encendido o no está en el puerto 9090.

- **Error de acceso a MySQL al iniciar el backend**: revise que el servicio de MySQL esté iniciado y que la contraseña de "root" coincida con la de "application.properties".

- **"JAVA_HOME" no está definido**: configurar la variable de entorno con la ruta del JDK y abrir una nueva terminal.
