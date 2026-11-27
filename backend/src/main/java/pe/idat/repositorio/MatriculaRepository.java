package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.Matricula;

@Repository
public interface MatriculaRepository extends JpaRepository<Matricula, Integer> {

	@Query(value = "SELECT * FROM matricula ORDER BY id_matricula DESC", nativeQuery = true)
	List<Matricula> listarMatriculas();

	@Query(value = "SELECT * FROM matricula WHERE id_matricula = :id", nativeQuery = true)
	Matricula buscarMatriculaId(@Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM matricula WHERE id_alumno = :alumno AND id_seccion = :seccion "
			+ "AND estado = 1 AND id_matricula <> :id", nativeQuery = true)
	int contarMatriculaActiva(@Param("alumno") Integer alumno, @Param("seccion") Integer seccion, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM matricula m INNER JOIN seccion s ON s.id_seccion = m.id_seccion "
			+ "WHERE m.id_alumno = :alumno AND s.periodo_academico = :periodo AND m.estado = 1 AND m.id_matricula <> :id", nativeQuery = true)
	int contarMatriculaPeriodo(@Param("alumno") Integer alumno, @Param("periodo") String periodo, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM matricula WHERE id_seccion = :seccion AND estado = 1 AND id_matricula <> :id", nativeQuery = true)
	int contarAlumnosSeccion(@Param("seccion") Integer seccion, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM matricula WHERE estado = 1", nativeQuery = true)
	int contarActivas();

	@Query(value = "SELECT COUNT(*) FROM matricula m INNER JOIN curso c ON c.id_seccion = m.id_seccion "
			+ "WHERE c.id_curso = :curso AND m.id_alumno = :alumno AND m.estado = 1", nativeQuery = true)
	int alumnoEnCurso(@Param("curso") Integer curso, @Param("alumno") Integer alumno);
}
