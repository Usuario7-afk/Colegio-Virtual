package pe.idat.repositorio;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.NotaCurso;

@Repository
public interface NotaRepository extends JpaRepository<NotaCurso, Integer> {

	@Query(value = "SELECT * FROM nota_curso WHERE id_nota = :id", nativeQuery = true)
	NotaCurso buscarNotaId(@Param("id") Integer id);

	@Query(value = "SELECT * FROM nota_curso WHERE id_curso = :curso AND id_alumno = :alumno ORDER BY id_nota", nativeQuery = true)
	List<NotaCurso> listarNotasAlumnoCurso(@Param("curso") Integer curso, @Param("alumno") Integer alumno);

	@Query(value = "SELECT COUNT(*) FROM nota_curso WHERE id_curso = :curso AND id_alumno = :alumno", nativeQuery = true)
	int contarNotas(@Param("curso") Integer curso, @Param("alumno") Integer alumno);

	@Query(value = "SELECT COALESCE(SUM(ponderacion), 0) FROM nota_curso WHERE id_curso = :curso "
			+ "AND id_alumno = :alumno AND id_nota <> :id", nativeQuery = true)
	BigDecimal sumarPonderacion(@Param("curso") Integer curso, @Param("alumno") Integer alumno, @Param("id") Integer id);
}
