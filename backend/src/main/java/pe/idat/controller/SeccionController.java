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
import pe.idat.model.Seccion;
import pe.idat.service.SeccionService;

@RestController
@RequestMapping("/seccion")
public class SeccionController {

	@Autowired
	private SeccionService seccionService;

	@GetMapping("/listar")
	public List<Seccion> listar() {
		return seccionService.listarSecciones();
	}

	@GetMapping("/unaseccion/{id}")
	public Seccion unaSeccion(@PathVariable("id") Integer id) {
		return seccionService.unaSeccion(id);
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarSeccion(@Valid @RequestBody Seccion s) {
		seccionService.registrarSeccion(s);
		return Map.of("mensaje", "Sección registrada correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarSeccion(@Valid @RequestBody Seccion s, @PathVariable("id") Integer id) {
		seccionService.actualizarSeccion(id, s);
		return Map.of("mensaje", "Sección actualizada correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarSeccion(@PathVariable("id") Integer id) {
		seccionService.eliminarSeccion(id);
		return Map.of("mensaje", "Sección dada de baja correctamente");
	}
}
