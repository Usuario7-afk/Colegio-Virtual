package pe.idat.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.model.Matricula;
import pe.idat.model.Seccion;
import pe.idat.repositorio.AlumnoRepository;
import pe.idat.repositorio.MatriculaRepository;
import pe.idat.repositorio.SeccionRepository;

@Service
public class MatriculaService {

	@Autowired
	private MatriculaRepository matriculaRepo;

	@Autowired
	private SeccionRepository seccionRepo;

	@Autowired
	private AlumnoRepository alumnoRepo;

	public List<Matricula> listarMatriculas() {
		return matriculaRepo.listarMatriculas();
	}

	public Matricula unaMatricula(Integer id) {
		Matricula m = matriculaRepo.buscarMatriculaId(id);
		if (m == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe la matrícula con código " + id);
		}
		return m;
	}

	public void registrarMatricula(Matricula m) {
		m.setIdMatricula(null);
		m.setEstado(1);
		validar(m, 0);
		matriculaRepo.save(m);
	}

	public void actualizarMatricula(Integer id, Matricula m) {
		unaMatricula(id);
		m.setIdMatricula(id);
		if (m.getEstado() == null) {
			m.setEstado(1);
		}
		if (m.getEstado() == 1) {
			validar(m, id);
		}
		matriculaRepo.save(m);
	}

	public void eliminarMatricula(Integer id) {
		Matricula m = unaMatricula(id);
		m.setEstado(0);
		matriculaRepo.save(m);
	}

	private void validar(Matricula m, Integer id) {
		if (alumnoRepo.findById(m.getIdAlumno()).isEmpty()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El alumno seleccionado no existe");
		}
		Seccion s = seccionRepo.buscarSeccionId(m.getIdSeccion());
		if (s == null || s.getEstado() == 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La sección no existe o está inactiva");
		}
		if (matriculaRepo.contarMatriculaActiva(m.getIdAlumno(), m.getIdSeccion(), id) > 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El alumno ya está matriculado en esa sección");
		}
		if (matriculaRepo.contarMatriculaPeriodo(m.getIdAlumno(), s.getPeriodoAcademico(), id) > 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
					"El alumno ya tiene una matrícula activa en el periodo " + s.getPeriodoAcademico());
		}
		if (matriculaRepo.contarAlumnosSeccion(m.getIdSeccion(), id) >= s.getCapacidadMaxima()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La sección ya llegó a su capacidad máxima");
		}
	}
}
