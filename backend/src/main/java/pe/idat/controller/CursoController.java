package pe.idat.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import pe.idat.model.Curso;
import pe.idat.service.CursoService;

@RestController
@RequestMapping("/curso")
public class CursoController {

	@Autowired
	private CursoService cursoService;

	@GetMapping("/listar")
	public List<Curso> listar() {
		return cursoService.listarCursos();
	}

	@GetMapping("/uncurso/{id}")
	public Curso unCurso(@PathVariable("id") Integer id) {
		return cursoService.unCurso(id);
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarCurso(@Valid @RequestBody Curso c) {
		cursoService.registrarCurso(c);
		System.out.println("Curso registrado.");
		return Map.of("mensaje", "Curso registrado correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarCurso(@Valid @RequestBody Curso c, @PathVariable("id") Integer id) {
		cursoService.actualizarCurso(id, c);
		System.out.println("Curso actualizado.");
		return Map.of("mensaje", "Curso actualizado correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarCurso(@PathVariable("id") Integer id) {
		cursoService.eliminarCurso(id);
		System.out.println("Curso eliminado.");
		return Map.of("mensaje", "Curso dado de baja correctamente");
	}
}
