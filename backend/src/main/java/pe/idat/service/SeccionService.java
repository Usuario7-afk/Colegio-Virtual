package pe.idat.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.model.Seccion;
import pe.idat.repositorio.SeccionRepository;

@Service
public class SeccionService {

	@Autowired
	private SeccionRepository seccionRepo;

	public List<Seccion> listarSecciones() {
		return seccionRepo.listarSecciones();
	}

	public Seccion unaSeccion(Integer id) {
		Seccion s = seccionRepo.buscarSeccionId(id);
		if (s == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe la sección con código " + id);
		}
		return s;
	}

	public Seccion registrarSeccion(Seccion s) {
		s.setIdSeccion(null);
		s.setEstado(1);
		return seccionRepo.save(s);
	}

	public Seccion actualizarSeccion(Integer id, Seccion s) {
		unaSeccion(id);
		s.setIdSeccion(id);
		if (s.getEstado() == null) {
			s.setEstado(1);
		}
		return seccionRepo.save(s);
	}

	public void eliminarSeccion(Integer id) {
		Seccion s = unaSeccion(id);
		s.setEstado(0);
		seccionRepo.save(s);
	}
}
