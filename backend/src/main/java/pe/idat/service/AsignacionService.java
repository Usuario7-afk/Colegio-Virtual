package pe.idat.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.model.AsignacionCurso;
import pe.idat.repositorio.AsignacionRepository;
import pe.idat.repositorio.CursoRepository;
import pe.idat.repositorio.DocenteRepository;

@Service
public class AsignacionService {

	@Autowired
	private AsignacionRepository asignacionRepo;

	@Autowired
	private DocenteRepository docenteRepo;

	@Autowired
	private CursoRepository cursoRepo;

	public List<AsignacionCurso> listarAsignaciones() {
		return asignacionRepo.listarAsignaciones();
	}

	public AsignacionCurso unaAsignacion(Integer id) {
		AsignacionCurso a = asignacionRepo.buscarAsignacionId(id);
		if (a == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe la asignación con código " + id);
		}
		return a;
	}

	public void registrarAsignacion(AsignacionCurso a) {
		a.setIdAsignacion(null);
		a.setEstado(1);
		validar(a, 0);
		asignacionRepo.save(a);
	}

	public void actualizarAsignacion(Integer id, AsignacionCurso a) {
		AsignacionCurso actual = unaAsignacion(id);
		a.setIdAsignacion(id);
		a.setFechaAsignacion(actual.getFechaAsignacion());
		if (a.getEstado() == null) {
			a.setEstado(1);
		}
		if (a.getEstado() == 1) {
			validar(a, id);
		}
		asignacionRepo.save(a);
	}

	public void eliminarAsignacion(Integer id) {
		AsignacionCurso a = unaAsignacion(id);
		a.setEstado(0);
		asignacionRepo.save(a);
	}

	private void validar(AsignacionCurso a, Integer id) {
		if (docenteRepo.findById(a.getIdDocente()).isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El docente seleccionado no existe");
		}
		if (cursoRepo.buscarCursoId(a.getIdCurso()) == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El curso seleccionado no existe");
		}
		if (asignacionRepo.contarAsignacion(a.getIdDocente(), a.getIdCurso(), id) > 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El docente ya tiene asignado ese curso");
		}
	}
}
