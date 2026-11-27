package pe.idat.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.model.Alumno;
import pe.idat.model.AsignacionCurso;
import pe.idat.model.Docente;
import pe.idat.repositorio.AlumnoRepository;
import pe.idat.repositorio.AsignacionRepository;
import pe.idat.repositorio.DocenteRepository;

@Service
public class DocenteService {

	@Autowired
	private DocenteRepository docenteRepo;

	@Autowired
	private AsignacionRepository asignacionRepo;

	@Autowired
	private AlumnoRepository alumnoRepo;

	public List<Docente> listarDocentes() {
		return docenteRepo.listarDocentesActivos();
	}

	public Docente docenteSesion(Integer idUsuario) {
		Docente d = docenteRepo.buscarPorUsuario(idUsuario);
		if (d == null) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "El usuario no está registrado como docente");
		}
		return d;
	}

	public List<AsignacionCurso> misCursos(Integer idUsuario) {
		Docente d = docenteSesion(idUsuario);
		return asignacionRepo.listarPorDocente(d.getIdDocente());
	}

	public List<Alumno> alumnosCurso(Integer idCurso, Integer idUsuario) {
		validarCursoAsignado(idCurso, idUsuario);
		return alumnoRepo.listarAlumnosCurso(idCurso);
	}

	// el docente solo puede ver o tocar notas de cursos que tiene asignados
	public void validarCursoAsignado(Integer idCurso, Integer idUsuario) {
		Docente d = docenteSesion(idUsuario);
		if (asignacionRepo.contarAsignacion(d.getIdDocente(), idCurso, 0) == 0) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "No tiene asignado este curso");
		}
	}
}
