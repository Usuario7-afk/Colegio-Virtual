package pe.idat.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.idat.model.Alumno;
import pe.idat.model.AsignacionCurso;
import pe.idat.model.Docente;
import pe.idat.service.DocenteService;

@RestController
@RequestMapping("/docente")
public class DocenteController {

	@Autowired
	private DocenteService docenteService;

	// solo admin (para el combo de asignaciones)
	@GetMapping("/listar")
	public List<Docente> listar() {
		return docenteService.listarDocentes();
	}

	@GetMapping("/miscursos")
	public List<AsignacionCurso> misCursos(Authentication auth) {
		return docenteService.misCursos((Integer) auth.getPrincipal());
	}

	@GetMapping("/curso/{idCurso}/alumnos")
	public List<Alumno> alumnosCurso(@PathVariable("idCurso") Integer idCurso, Authentication auth) {
		return docenteService.alumnosCurso(idCurso, (Integer) auth.getPrincipal());
	}
}
