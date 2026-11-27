package pe.idat.service;

import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import pe.idat.repositorio.AsignacionRepository;
import pe.idat.repositorio.CursoRepository;
import pe.idat.repositorio.MatriculaRepository;
import pe.idat.repositorio.SeccionRepository;
import pe.idat.repositorio.UsuarioRepository;

@Service
public class ReporteService {

	@Autowired
	private UsuarioRepository usuarioRepo;

	@Autowired
	private CursoRepository cursoRepo;

	@Autowired
	private SeccionRepository seccionRepo;

	@Autowired
	private MatriculaRepository matriculaRepo;

	@Autowired
	private AsignacionRepository asignacionRepo;

	public Map<String, Integer> resumen() {
		Map<String, Integer> datos = new LinkedHashMap<>();
		datos.put("administradores", usuarioRepo.contarPorRol("ADMIN"));
		datos.put("docentes", usuarioRepo.contarPorRol("DOCENTE"));
		datos.put("alumnos", usuarioRepo.contarPorRol("ALUMNO"));
		datos.put("cursos", cursoRepo.contarActivos());
		datos.put("secciones", seccionRepo.contarActivas());
		datos.put("matriculas", matriculaRepo.contarActivas());
		datos.put("asignaciones", asignacionRepo.contarActivas());
		return datos;
	}
}
