package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.Seccion;

@Repository
public interface SeccionRepository extends JpaRepository<Seccion, Integer> {

	@Query(value = "SELECT * FROM seccion ORDER BY periodo_academico DESC, nombre_seccion", nativeQuery = true)
	List<Seccion> listarSecciones();

	@Query(value = "SELECT * FROM seccion WHERE id_seccion = :id", nativeQuery = true)
	Seccion buscarSeccionId(@Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM seccion WHERE estado = 1", nativeQuery = true)
	int contarActivas();
}
