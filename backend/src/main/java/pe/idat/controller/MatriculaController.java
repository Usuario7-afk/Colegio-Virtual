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
import pe.idat.model.Matricula;
import pe.idat.service.MatriculaService;

@RestController
@RequestMapping("/matricula")
public class MatriculaController {

	@Autowired
	private MatriculaService matriculaService;

	@GetMapping("/listar")
	public List<Matricula> listar() {
		return matriculaService.listarMatriculas();
	}

	@GetMapping("/unamatricula/{id}")
	public Matricula unaMatricula(@PathVariable("id") Integer id) {
		return matriculaService.unaMatricula(id);
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarMatricula(@Valid @RequestBody Matricula m) {
		matriculaService.registrarMatricula(m);
		return Map.of("mensaje", "Matrícula registrada correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarMatricula(@Valid @RequestBody Matricula m, @PathVariable("id") Integer id) {
		matriculaService.actualizarMatricula(id, m);
		return Map.of("mensaje", "Matrícula actualizada correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarMatricula(@PathVariable("id") Integer id) {
		matriculaService.eliminarMatricula(id);
		return Map.of("mensaje", "Matrícula anulada correctamente");
	}
}
