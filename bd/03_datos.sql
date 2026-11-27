USE bd_colegio;

INSERT INTO rol(nombre_rol, descripcion) VALUES
('ADMIN', 'Administrador del sistema, gestiona usuarios, cursos, secciones, matrículas y asignaciones'),
('DOCENTE', 'Profesor, consulta sus cursos y alumnos y registra notas'),
('ALUMNO', 'Estudiante, consulta sus cursos y notas');

-- Contraseñas: Admin123, Docente123, Alumno123 (hash BCrypt generado con pe.idat.GenerarClave)
INSERT INTO usuario(dni, nombre, apellido, email, password_hash, id_rol) VALUES
('70000001', 'Carlos', 'Mendoza Ruiz', 'admin@colegio.edu.pe', '$2a$10$k71wRHBeLTwjNOf0SnYI7O4jwGC.lYyk.ddc9kIvy64smTVrsNboG', 1),
('40000001', 'Juan', 'Pérez Gómez', 'jperez@colegio.edu.pe', '$2a$10$8TDgkgowdO6nMVHWNjRt3Ovahz82ReKA2BgsUzS0fZIkOwW9UXdUK', 2),
('40000002', 'María', 'Salazar Quispe', 'msalazar@colegio.edu.pe', '$2a$10$8TDgkgowdO6nMVHWNjRt3Ovahz82ReKA2BgsUzS0fZIkOwW9UXdUK', 2),
('75000001', 'Lucía', 'Torres Vargas', 'ltorres@colegio.edu.pe', '$2a$10$SSIZQlxjWF4OkjOhsd75I.njIqq4ewkq23u.1WU5g15W8MFMDGxZa', 3),
('75000002', 'Diego', 'Ramos Flores', 'dramos@colegio.edu.pe', '$2a$10$SSIZQlxjWF4OkjOhsd75I.njIqq4ewkq23u.1WU5g15W8MFMDGxZa', 3),
('75000003', 'Valeria', 'Castro León', 'vcastro@colegio.edu.pe', '$2a$10$SSIZQlxjWF4OkjOhsd75I.njIqq4ewkq23u.1WU5g15W8MFMDGxZa', 3),
('75000004', 'Mateo', 'Huamán Rojas', 'mhuaman@colegio.edu.pe', '$2a$10$SSIZQlxjWF4OkjOhsd75I.njIqq4ewkq23u.1WU5g15W8MFMDGxZa', 3);

INSERT INTO docente(id_usuario, especialidad, grado_academico, telefono) VALUES
(2, 'Matemática', 'Licenciado en Educación', '987654321'),
(3, 'Comunicación', 'Magíster en Educación', '987123456');

INSERT INTO alumno(id_usuario, dni_apoderado, telefono, fecha_nacimiento) VALUES
(4, '41000001', '912345671', '2011-03-15'),
(5, '41000002', '912345672', '2011-07-22'),
(6, '41000003', '912345673', '2011-01-10'),
(7, '41000004', '912345674', '2010-11-05');

INSERT INTO seccion(nombre_seccion, periodo_academico, capacidad_maxima) VALUES
('3ro A', '2026', 30),
('3ro B', '2026', 30),
('4to A', '2026', 25);

INSERT INTO curso(id_seccion, nombre, descripcion) VALUES
(1, 'Matemática', 'Álgebra, geometría y estadística básica'),
(1, 'Comunicación', 'Comprensión lectora y producción de textos'),
(1, 'Ciencia y Tecnología', 'Física, química y biología'),
(2, 'Historia', 'Historia del Perú y del mundo'),
(2, 'Inglés', 'Inglés nivel básico'),
(2, 'Matemática', 'Álgebra, geometría y estadística básica');

INSERT INTO asignacion_curso(id_docente, id_curso) VALUES
(1, 1),
(1, 3),
(1, 6),
(2, 2),
(2, 4);

INSERT INTO matricula(id_alumno, id_seccion, fecha_matricula) VALUES
(1, 1, '2026-03-02'),
(2, 1, '2026-03-02'),
(3, 1, '2026-03-03'),
(4, 2, '2026-03-03');

INSERT INTO nota_curso(id_curso, id_alumno, nombre_evaluacion, calificacion, ponderacion) VALUES
(1, 1, 'Práctica calificada 1', 15.00, 30.00),
(1, 1, 'Examen parcial', 13.00, 30.00),
(1, 1, 'Examen final', 17.00, 40.00),
(1, 2, 'Práctica calificada 1', 10.00, 30.00),
(1, 2, 'Examen parcial', 12.00, 30.00),
(2, 1, 'Práctica calificada 1', 16.00, 50.00),
(3, 3, 'Práctica calificada 1', 9.00, 40.00);
