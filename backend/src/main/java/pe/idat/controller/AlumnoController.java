package pe.idat.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.idat.dto.CursoNotasDTO;
import pe.idat.model.Alumno;
import pe.idat.model.Curso;
import pe.idat.service.AlumnoService;

@RestController
@RequestMapping("/alumno")
public class AlumnoController {

	@Autowired
	private AlumnoService alumnoService;

	// solo admin (para el combo de matriculas)
	@GetMapping("/listar")
	public List<Alumno> listar() {
		return alumnoService.listarAlumnos();
	}

	@GetMapping("/miscursos")
	public List<Curso> misCursos(Authentication auth) {
		return alumnoService.misCursos((Integer) auth.getPrincipal());
	}

	@GetMapping("/misnotas")
	public List<CursoNotasDTO> misNotas(Authentication auth) {
		return alumnoService.misNotas((Integer) auth.getPrincipal());
	}
}
