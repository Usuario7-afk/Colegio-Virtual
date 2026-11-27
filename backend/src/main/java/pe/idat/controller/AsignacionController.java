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
import pe.idat.model.AsignacionCurso;
import pe.idat.service.AsignacionService;

@RestController
@RequestMapping("/asignacion")
public class AsignacionController {

	@Autowired
	private AsignacionService asignacionService;

	@GetMapping("/listar")
	public List<AsignacionCurso> listar() {
		return asignacionService.listarAsignaciones();
	}

	@GetMapping("/unaasignacion/{id}")
	public AsignacionCurso unaAsignacion(@PathVariable("id") Integer id) {
		return asignacionService.unaAsignacion(id);
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarAsignacion(@Valid @RequestBody AsignacionCurso a) {
		asignacionService.registrarAsignacion(a);
		return Map.of("mensaje", "Curso asignado correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarAsignacion(@Valid @RequestBody AsignacionCurso a, @PathVariable("id") Integer id) {
		asignacionService.actualizarAsignacion(id, a);
		return Map.of("mensaje", "Asignación actualizada correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarAsignacion(@PathVariable("id") Integer id) {
		asignacionService.eliminarAsignacion(id);
		return Map.of("mensaje", "Asignación anulada correctamente");
	}
}
