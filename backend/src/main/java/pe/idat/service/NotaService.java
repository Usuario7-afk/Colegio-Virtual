package pe.idat.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.dto.NotaAlumnoDTO;
import pe.idat.model.Alumno;
import pe.idat.model.NotaCurso;
import pe.idat.repositorio.AlumnoRepository;
import pe.idat.repositorio.MatriculaRepository;
import pe.idat.repositorio.NotaRepository;

@Service
public class NotaService {

	private static final int MAXIMO_NOTAS = 3;
	private static final BigDecimal MAXIMO_PONDERACION = new BigDecimal("100");

	@Autowired
	private NotaRepository notaRepo;

	@Autowired
	private AlumnoRepository alumnoRepo;

	@Autowired
	private MatriculaRepository matriculaRepo;

	@Autowired
	private DocenteService docenteService;

	// promedio ponderado: suma(calificacion * ponderacion) / suma(ponderacion)
	public static BigDecimal calcularPromedio(List<NotaCurso> notas) {
		if (notas == null || notas.isEmpty()) {
			return null;
		}
		BigDecimal suma = BigDecimal.ZERO;
		BigDecimal pesos = BigDecimal.ZERO;
		for (NotaCurso n : notas) {
			suma = suma.add(n.getCalificacion().multiply(n.getPonderacion()));
			pesos = pesos.add(n.getPonderacion());
		}
		if (pesos.compareTo(BigDecimal.ZERO) == 0) {
			return null;
		}
		return suma.divide(pesos, 2, RoundingMode.HALF_UP);
	}

	public List<NotaAlumnoDTO> listarNotasCurso(Integer idCurso, Integer idUsuario) {
		docenteService.validarCursoAsignado(idCurso, idUsuario);

		List<NotaAlumnoDTO> lista = new ArrayList<>();
		for (Alumno a : alumnoRepo.listarAlumnosCurso(idCurso)) {
			List<NotaCurso> notas = notaRepo.listarNotasAlumnoCurso(idCurso, a.getIdAlumno());
			BigDecimal pesos = BigDecimal.ZERO;
			for (NotaCurso n : notas) {
				pesos = pesos.add(n.getPonderacion());
			}
			String nombre = a.getUsuario().getApellido() + ", " + a.getUsuario().getNombre();
			lista.add(new NotaAlumnoDTO(a.getIdAlumno(), a.getUsuario().getDni(), nombre, notas, pesos,
					calcularPromedio(notas)));
		}
		return lista;
	}

	public NotaCurso unaNota(Integer id, Integer idUsuario) {
		NotaCurso n = notaRepo.buscarNotaId(id);
		if (n == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe la nota con código " + id);
		}
		docenteService.validarCursoAsignado(n.getIdCurso(), idUsuario);
		return n;
	}

	public void registrarNota(NotaCurso n, Integer idUsuario) {
		if (n.getIdCurso() == null || n.getIdAlumno() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Debe indicar el curso y el alumno");
		}
		docenteService.validarCursoAsignado(n.getIdCurso(), idUsuario);

		if (matriculaRepo.alumnoEnCurso(n.getIdCurso(), n.getIdAlumno()) == 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El alumno no está matriculado en la sección del curso");
		}
		if (notaRepo.contarNotas(n.getIdCurso(), n.getIdAlumno()) >= MAXIMO_NOTAS) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El alumno ya tiene el máximo de 3 notas en este curso");
		}
		validarPonderacion(n, 0);

		n.setIdNota(null);
		notaRepo.save(n);
	}

	public void actualizarNota(Integer id, NotaCurso n, Integer idUsuario) {
		NotaCurso actual = unaNota(id, idUsuario);
		actual.setNombreEvaluacion(n.getNombreEvaluacion());
		actual.setCalificacion(n.getCalificacion());
		actual.setPonderacion(n.getPonderacion());
		validarPonderacion(actual, id);
		notaRepo.save(actual);
	}

	public void eliminarNota(Integer id, Integer idUsuario) {
		unaNota(id, idUsuario);
		notaRepo.deleteById(id);
	}

	private void validarPonderacion(NotaCurso n, Integer id) {
		BigDecimal otras = notaRepo.sumarPonderacion(n.getIdCurso(), n.getIdAlumno(), id);
		BigDecimal total = otras.add(n.getPonderacion());
		if (total.compareTo(MAXIMO_PONDERACION) > 0) {
			BigDecimal disponible = MAXIMO_PONDERACION.subtract(otras);
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
					"La suma de ponderaciones no puede pasar de 100. Disponible: " + disponible.stripTrailingZeros().toPlainString());
		}
	}
}
