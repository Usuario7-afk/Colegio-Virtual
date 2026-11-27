USE bd_colegio;

-- Usuarios

DELIMITER //
create procedure sp_MantRegistrarUsuario(
	in p_dni varchar(8),
    in p_nombre varchar(100),
    in p_apellido varchar(100),
    in p_email varchar(150),
    in p_password varchar(255),
    in p_idrol int,
    in p_especialidad varchar(150),
    in p_grado varchar(100),
    in p_telefono varchar(20),
    in p_dniapoderado varchar(8),
    in p_fechanacimiento date
)
begin
	declare v_idusuario int;
    declare v_rol varchar(50);

	insert into usuario(dni, nombre, apellido, email, password_hash, id_rol)
    values(p_dni, p_nombre, p_apellido, p_email, p_password, p_idrol);

    set v_idusuario = last_insert_id();
    select nombre_rol into v_rol from rol where id_rol = p_idrol;

    if v_rol = 'DOCENTE' then
		insert into docente(id_usuario, especialidad, grado_academico, telefono)
        values(v_idusuario, p_especialidad, p_grado, p_telefono);
    elseif v_rol = 'ALUMNO' then
		insert into alumno(id_usuario, dni_apoderado, telefono, fecha_nacimiento)
        values(v_idusuario, p_dniapoderado, p_telefono, p_fechanacimiento);
    end if;
End;
//
DELIMITER ;


DELIMITER //
create procedure sp_MantActualizarUsuario(
	in p_id int,
	in p_dni varchar(8),
    in p_nombre varchar(100),
    in p_apellido varchar(100),
    in p_email varchar(150),
    in p_password varchar(255),
    in p_idrol int,
    in p_estado tinyint,
    in p_especialidad varchar(150),
    in p_grado varchar(100),
    in p_telefono varchar(20),
    in p_dniapoderado varchar(8),
    in p_fechanacimiento date
)
begin
	declare v_rol varchar(50);

	update usuario set dni=p_dni, nombre=p_nombre, apellido=p_apellido, email=p_email,
		id_rol=p_idrol, estado=p_estado
    where id_usuario=p_id;

    -- la contraseña solo cambia si se envía una nueva
    if p_password is not null and p_password <> '' then
		update usuario set password_hash=p_password where id_usuario=p_id;
    end if;

    select nombre_rol into v_rol from rol where id_rol = p_idrol;

    if v_rol = 'DOCENTE' then
		if exists(select 1 from docente where id_usuario=p_id) then
			update docente set especialidad=p_especialidad, grado_academico=p_grado, telefono=p_telefono
            where id_usuario=p_id;
        else
			insert into docente(id_usuario, especialidad, grado_academico, telefono)
            values(p_id, p_especialidad, p_grado, p_telefono);
        end if;
    elseif v_rol = 'ALUMNO' then
		if exists(select 1 from alumno where id_usuario=p_id) then
			update alumno set dni_apoderado=p_dniapoderado, telefono=p_telefono, fecha_nacimiento=p_fechanacimiento
            where id_usuario=p_id;
        else
			insert into alumno(id_usuario, dni_apoderado, telefono, fecha_nacimiento)
            values(p_id, p_dniapoderado, p_telefono, p_fechanacimiento);
        end if;
    end if;
End;
//
DELIMITER ;


DELIMITER //
create procedure sp_MantEliminarUsuario(
	in p_id int
)
begin
	update usuario set estado=0 where id_usuario=p_id;
End;
//
DELIMITER ;


-- Cursos

DELIMITER //
create procedure sp_MantRegistrarCurso(
	in p_idseccion int,
    in p_nombre varchar(150),
    in p_descripcion text
)
begin
	insert into curso(id_seccion, nombre, descripcion) values(p_idseccion, p_nombre, p_descripcion);
End;
//
DELIMITER ;


DELIMITER //
create procedure sp_MantActualizarCurso(
	in p_id int,
	in p_idseccion int,
    in p_nombre varchar(150),
    in p_descripcion text,
    in p_estado tinyint
)
begin
	update curso set id_seccion=p_idseccion, nombre=p_nombre, descripcion=p_descripcion, estado=p_estado
    where id_curso=p_id;
End;
//
DELIMITER ;


DELIMITER //
create procedure sp_MantEliminarCurso(
	in p_id int
)
begin
	update curso set estado=0 where id_curso=p_id;
End;
//
DELIMITER ;


-- Pruebas
-- call sp_MantRegistrarCurso(1, 'Arte y Cultura', 'Curso de prueba');
-- call sp_MantActualizarCurso(6, 1, 'Arte y Cultura', 'Curso actualizado', 1);
-- call sp_MantEliminarCurso(6);
-- select * from curso;
