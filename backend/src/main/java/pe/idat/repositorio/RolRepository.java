package pe.idat.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pe.idat.model.Rol;

@Repository
public interface RolRepository extends JpaRepository<Rol, Integer> {

}
