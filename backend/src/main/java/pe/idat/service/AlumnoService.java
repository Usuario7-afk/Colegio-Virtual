package pe.idat.service;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.dto.CursoNotasDTO;
import pe.idat.model.Alumno;
import pe.idat.model.AsignacionCurso;
import pe.idat.model.Curso;
import pe.idat.model.NotaCurso;
import pe.idat.repositorio.AlumnoRepository;
import pe.idat.repositorio.AsignacionRepository;
import pe.idat.repositorio.CursoRepository;
import pe.idat.repositorio.NotaRepository;

@Service
public class AlumnoService {

	@Autowired
	private AlumnoRepository alumnoRepo;

	@Autowired
	private CursoRepository cursoRepo;

	@Autowired
	private NotaRepository notaRepo;

	@Autowired
	private AsignacionRepository asignacionRepo;

	public List<Alumno> listarAlumnos() {
		return alumnoRepo.listarAlumnosActivos();
	}

	private Alumno alumnoSesion(Integer idUsuario) {
		Alumno a = alumnoRepo.buscarPorUsuario(idUsuario);
		if (a == null) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "El usuario no está registrado como alumno");
		}
		return a;
	}

	public List<Curso> misCursos(Integer idUsuario) {
		Alumno a = alumnoSesion(idUsuario);
		return cursoRepo.listarCursosAlumno(a.getIdAlumno());
	}

	public List<CursoNotasDTO> misNotas(Integer idUsuario) {
		Alumno a = alumnoSesion(idUsuario);
		List<CursoNotasDTO> lista = new ArrayList<>();

		for (Curso c : cursoRepo.listarCursosAlumno(a.getIdAlumno())) {
			List<NotaCurso> notas = notaRepo.listarNotasAlumnoCurso(c.getIdCurso(), a.getIdAlumno());
			AsignacionCurso asig = asignacionRepo.buscarPorCurso(c.getIdCurso());
			String docente = "Sin asignar";
			if (asig != null) {
				docente = asig.getDocente().getUsuario().getNombre() + " " + asig.getDocente().getUsuario().getApellido();
			}
			String seccion = c.getSeccion().getNombreSeccion() + " - " + c.getSeccion().getPeriodoAcademico();
			lista.add(new CursoNotasDTO(c.getIdCurso(), c.getNombre(), seccion, docente, notas,
					NotaService.calcularPromedio(notas)));
		}
		return lista;
	}
}
