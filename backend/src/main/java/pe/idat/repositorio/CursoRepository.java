package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import pe.idat.model.Curso;

@Repository
public interface CursoRepository extends JpaRepository<Curso, Integer> {

	@Query(value = "SELECT * FROM curso ORDER BY id_curso DESC", nativeQuery = true)
	List<Curso> listarCursos();

	@Query(value = "SELECT * FROM curso WHERE id_curso = :idcur", nativeQuery = true)
	Curso buscarCursoId(@Param("idcur") Integer idcur);

	@Query(value = "SELECT c.* FROM curso c INNER JOIN matricula m ON m.id_seccion = c.id_seccion "
			+ "WHERE m.id_alumno = :idalumno AND m.estado = 1 AND c.estado = 1 ORDER BY c.nombre", nativeQuery = true)
	List<Curso> listarCursosAlumno(@Param("idalumno") Integer idalumno);

	@Query(value = "SELECT COUNT(*) FROM curso WHERE estado = 1", nativeQuery = true)
	int contarActivos();

	@Transactional(propagation = Propagation.REQUIRED)
	@Modifying
	@Query(value = "{call sp_MantRegistrarCurso(:sec, :nom, :descrip)}", nativeQuery = true)
	void registrarCurso(
			@Param("sec") Integer sec,
			@Param("nom") String nom,
			@Param("descrip") String descrip
		);

	@Transactional
	@Modifying
	@Query(value = "{call sp_MantActualizarCurso(:codigo, :sec, :nom, :descrip, :estado)}", nativeQuery = true)
	void actualizarCurso(
			@Param("codigo") Integer codigo,
			@Param("sec") Integer sec,
			@Param("nom") String nom,
			@Param("descrip") String descrip,
			@Param("estado") Integer estado
		);

	@Transactional
	@Modifying
	@Query(value = "{call sp_MantEliminarCurso(:codigo)}", nativeQuery = true)
	void eliminarCurso(@Param("codigo") Integer codigo);
}
