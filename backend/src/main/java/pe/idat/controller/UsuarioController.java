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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import pe.idat.dto.UsuarioDTO;
import pe.idat.model.Rol;
import pe.idat.service.UsuarioService;

@RestController
@RequestMapping("/usuario")
public class UsuarioController {

	@Autowired
	private UsuarioService usuarioService;

	@GetMapping("/listar")
	public List<UsuarioDTO> listar() {
		return usuarioService.listarUsuarios();
	}

	@GetMapping("/unusuario/{id}")
	public UsuarioDTO unUsuario(@PathVariable("id") Integer id) {
		return usuarioService.unUsuario(id);
	}

	@GetMapping("/existe")
	public Map<String, Boolean> existe(@RequestParam("campo") String campo, @RequestParam("valor") String valor,
			@RequestParam(value = "id", defaultValue = "0") Integer id) {
		return Map.of("existe", usuarioService.existeDato(campo, valor.trim(), id));
	}

	@GetMapping("/roles")
	public List<Rol> listarRoles() {
		return usuarioService.listarRoles();
	}

	@PostMapping("/registrar")
	public Map<String, String> registrarUsuario(@Valid @RequestBody UsuarioDTO u) {
		usuarioService.registrarUsuario(u);
		System.out.println("Usuario registrado.");
		return Map.of("mensaje", "Usuario registrado correctamente");
	}

	@PutMapping("/actualizar/{id}")
	public Map<String, String> actualizarUsuario(@Valid @RequestBody UsuarioDTO u, @PathVariable("id") Integer id) {
		usuarioService.actualizarUsuario(id, u);
		System.out.println("Usuario actualizado.");
		return Map.of("mensaje", "Usuario actualizado correctamente");
	}

	@DeleteMapping("/eliminar/{id}")
	public Map<String, String> eliminarUsuario(@PathVariable("id") Integer id, Authentication auth) {
		usuarioService.eliminarUsuario(id, (Integer) auth.getPrincipal());
		System.out.println("Usuario eliminado.");
		return Map.of("mensaje", "Usuario dado de baja correctamente");
	}
}
