package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.AsignacionCurso;

@Repository
public interface AsignacionRepository extends JpaRepository<AsignacionCurso, Integer> {

	@Query(value = "SELECT * FROM asignacion_curso ORDER BY id_asignacion DESC", nativeQuery = true)
	List<AsignacionCurso> listarAsignaciones();

	@Query(value = "SELECT * FROM asignacion_curso WHERE id_asignacion = :id", nativeQuery = true)
	AsignacionCurso buscarAsignacionId(@Param("id") Integer id);

	@Query(value = "SELECT a.* FROM asignacion_curso a INNER JOIN curso c ON c.id_curso = a.id_curso "
			+ "WHERE a.id_docente = :docente AND a.estado = 1 AND c.estado = 1 ORDER BY c.nombre", nativeQuery = true)
	List<AsignacionCurso> listarPorDocente(@Param("docente") Integer docente);

	@Query(value = "SELECT * FROM asignacion_curso WHERE id_curso = :curso AND estado = 1 LIMIT 1", nativeQuery = true)
	AsignacionCurso buscarPorCurso(@Param("curso") Integer curso);

	@Query(value = "SELECT COUNT(*) FROM asignacion_curso WHERE id_docente = :docente AND id_curso = :curso "
			+ "AND estado = 1 AND id_asignacion <> :id", nativeQuery = true)
	int contarAsignacion(@Param("docente") Integer docente, @Param("curso") Integer curso, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM asignacion_curso WHERE estado = 1", nativeQuery = true)
	int contarActivas();
}
