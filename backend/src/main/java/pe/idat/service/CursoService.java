package pe.idat.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.model.Curso;
import pe.idat.repositorio.CursoRepository;
import pe.idat.repositorio.SeccionRepository;

@Service
public class CursoService {

	@Autowired
	private CursoRepository cursoRepo;

	@Autowired
	private SeccionRepository seccionRepo;

	public List<Curso> listarCursos() {
		return cursoRepo.listarCursos();
	}

	public Curso unCurso(Integer id) {
		Curso c = cursoRepo.buscarCursoId(id);
		if (c == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el curso con código " + id);
		}
		return c;
	}

	public void registrarCurso(Curso cur) {
		validarSeccion(cur.getIdSeccion());
		cursoRepo.registrarCurso(cur.getIdSeccion(), cur.getNombre().trim(), cur.getDescripcion());
	}

	public void actualizarCurso(Integer id, Curso cur) {
		unCurso(id);
		validarSeccion(cur.getIdSeccion());
		Integer estado = cur.getEstado() == null ? 1 : cur.getEstado();
		cursoRepo.actualizarCurso(id, cur.getIdSeccion(), cur.getNombre().trim(), cur.getDescripcion(), estado);
	}

	public void eliminarCurso(Integer id) {
		unCurso(id);
		cursoRepo.eliminarCurso(id);
	}

	private void validarSeccion(Integer idSeccion) {
		if (seccionRepo.buscarSeccionId(idSeccion) == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La sección seleccionada no existe");
		}
	}
}
