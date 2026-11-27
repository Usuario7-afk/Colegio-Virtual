package pe.idat.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import pe.idat.dto.NotaAlumnoDTO;
import pe.idat.model.NotaCurso;
import pe.idat.service.NotaService;

@RestController
@RequestMapping("/nota")
public class NotaController {

	@Autowired
	private NotaService notaService;

	@GetMapping("/curso/{idCurso}")
	public List<NotaAlumnoDTO> notasCurso(@PathVariable("idCurso") Integer idCurso, Authentication auth) {
		return notaService.listarNotasCurso(idCurso, (Integer) auth.getPrincipal());
	}

	@GetMapping("/unanota/{id}")
	public NotaCurso unaNota(@PathVariable("id") Integer id, Authentication auth) {
		return notaService.unaNota(id, (Integer) auth.getPrincipal());
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarNota(@Valid @RequestBody NotaCurso n, Authentication auth) {
		notaService.registrarNota(n, (Integer) auth.getPrincipal());
		return Map.of("mensaje", "Nota registrada correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarNota(@Valid @RequestBody NotaCurso n, @PathVariable("id") Integer id,
			Authentication auth) {
		notaService.actualizarNota(id, n, (Integer) auth.getPrincipal());
		return Map.of("mensaje", "Nota actualizada correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarNota(@PathVariable("id") Integer id, Authentication auth) {
		notaService.eliminarNota(id, (Integer) auth.getPrincipal());
		return Map.of("mensaje", "Nota eliminada correctamente");
	}
}
