package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.Alumno;

@Repository
public interface AlumnoRepository extends JpaRepository<Alumno, Integer> {

	@Query(value = "SELECT * FROM alumno WHERE id_usuario = :idusuario", nativeQuery = true)
	Alumno buscarPorUsuario(@Param("idusuario") Integer idusuario);

	@Query(value = "SELECT a.* FROM alumno a INNER JOIN usuario u ON u.id_usuario = a.id_usuario "
			+ "INNER JOIN rol r ON r.id_rol = u.id_rol WHERE u.estado = 1 AND r.nombre_rol = 'ALUMNO' ORDER BY u.apellido", nativeQuery = true)
	List<Alumno> listarAlumnosActivos();

	// alumnos matriculados en la seccion a la que pertenece el curso
	@Query(value = "SELECT a.* FROM alumno a INNER JOIN usuario u ON u.id_usuario = a.id_usuario "
			+ "INNER JOIN matricula m ON m.id_alumno = a.id_alumno "
			+ "INNER JOIN curso c ON c.id_seccion = m.id_seccion "
			+ "WHERE c.id_curso = :idcurso AND m.estado = 1 AND u.estado = 1 ORDER BY u.apellido", nativeQuery = true)
	List<Alumno> listarAlumnosCurso(@Param("idcurso") Integer idcurso);
}
