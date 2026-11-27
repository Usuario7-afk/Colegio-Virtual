package pe.idat.repositorio;

import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import pe.idat.model.Usuario;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {

	@Query(value = "SELECT * FROM usuario ORDER BY id_usuario DESC", nativeQuery = true)
	List<Usuario> listarUsuarios();

	@Query(value = "SELECT * FROM usuario WHERE id_usuario = :id", nativeQuery = true)
	Usuario buscarUsuarioId(@Param("id") Integer id);

	@Query(value = "SELECT * FROM usuario WHERE email = :email", nativeQuery = true)
	Usuario buscarPorEmail(@Param("email") String email);

	@Query(value = "SELECT COUNT(*) FROM usuario WHERE dni = :dni AND id_usuario <> :id", nativeQuery = true)
	int contarDni(@Param("dni") String dni, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM usuario WHERE email = :email AND id_usuario <> :id", nativeQuery = true)
	int contarEmail(@Param("email") String email, @Param("id") Integer id);

	@Query(value = "SELECT COUNT(*) FROM usuario u INNER JOIN rol r ON r.id_rol = u.id_rol WHERE r.nombre_rol = :rol AND u.estado = 1", nativeQuery = true)
	int contarPorRol(@Param("rol") String rol);

	@Transactional(propagation = Propagation.REQUIRED)
	@Modifying
	@Query(value = "{call sp_MantRegistrarUsuario(:dni, :nom, :ape, :email, :pass, :idrol, :esp, :grado, :tel, :dniapo, :fnac)}", nativeQuery = true)
	void registrarUsuario(
			@Param("dni") String dni,
			@Param("nom") String nom,
			@Param("ape") String ape,
			@Param("email") String email,
			@Param("pass") String pass,
			@Param("idrol") Integer idrol,
			@Param("esp") String esp,
			@Param("grado") String grado,
			@Param("tel") String tel,
			@Param("dniapo") String dniapo,
			@Param("fnac") LocalDate fnac
		);

	@Transactional
	@Modifying
	@Query(value = "{call sp_MantActualizarUsuario(:id, :dni, :nom, :ape, :email, :pass, :idrol, :estado, :esp, :grado, :tel, :dniapo, :fnac)}", nativeQuery = true)
	void actualizarUsuario(
			@Param("id") Integer id,
			@Param("dni") String dni,
			@Param("nom") String nom,
			@Param("ape") String ape,
			@Param("email") String email,
			@Param("pass") String pass,
			@Param("idrol") Integer idrol,
			@Param("estado") Integer estado,
			@Param("esp") String esp,
			@Param("grado") String grado,
			@Param("tel") String tel,
			@Param("dniapo") String dniapo,
			@Param("fnac") LocalDate fnac
		);

	@Transactional
	@Modifying
	@Query(value = "{call sp_MantEliminarUsuario(:id)}", nativeQuery = true)
	void eliminarUsuario(@Param("id") Integer id);
}
