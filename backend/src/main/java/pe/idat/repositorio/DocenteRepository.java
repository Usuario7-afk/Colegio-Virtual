package pe.idat.repositorio;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import pe.idat.model.Docente;

@Repository
public interface DocenteRepository extends JpaRepository<Docente, Integer> {

	@Query(value = "SELECT * FROM docente WHERE id_usuario = :idusuario", nativeQuery = true)
	Docente buscarPorUsuario(@Param("idusuario") Integer idusuario);

	@Query(value = "SELECT d.* FROM docente d INNER JOIN usuario u ON u.id_usuario = d.id_usuario "
			+ "INNER JOIN rol r ON r.id_rol = u.id_rol WHERE u.estado = 1 AND r.nombre_rol = 'DOCENTE' ORDER BY u.apellido", nativeQuery = true)
	List<Docente> listarDocentesActivos();
}
