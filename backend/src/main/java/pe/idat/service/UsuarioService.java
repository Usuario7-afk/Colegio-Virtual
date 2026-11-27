package pe.idat.service;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.dto.UsuarioDTO;
import pe.idat.model.Alumno;
import pe.idat.model.Docente;
import pe.idat.model.Rol;
import pe.idat.model.Usuario;
import pe.idat.repositorio.AlumnoRepository;
import pe.idat.repositorio.DocenteRepository;
import pe.idat.repositorio.RolRepository;
import pe.idat.repositorio.UsuarioRepository;

@Service
public class UsuarioService {

	@Autowired
	private UsuarioRepository usuarioRepo;

	@Autowired
	private DocenteRepository docenteRepo;

	@Autowired
	private AlumnoRepository alumnoRepo;

	@Autowired
	private RolRepository rolRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;

	public List<Rol> listarRoles() {
		return rolRepo.findAll();
	}

	public List<UsuarioDTO> listarUsuarios() {
		List<UsuarioDTO> lista = new ArrayList<>();
		for (Usuario u : usuarioRepo.listarUsuarios()) {
			lista.add(convertir(u));
		}
		return lista;
	}

	public UsuarioDTO unUsuario(Integer id) {
		Usuario u = usuarioRepo.buscarUsuarioId(id);
		if (u == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el usuario con código " + id);
		}
		return convertir(u);
	}

	public void registrarUsuario(UsuarioDTO u) {
		if (u.getPassword() == null || u.getPassword().length() < 6) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña debe tener al menos 6 caracteres");
		}
		validar(u, 0);
		String rol = nombreRol(u.getIdRol());
		usuarioRepo.registrarUsuario(u.getDni(), u.getNombre(), u.getApellido(), u.getEmail(),
				passwordEncoder.encode(u.getPassword()), u.getIdRol(),
				u.getEspecialidad(), u.getGradoAcademico(), u.getTelefono(),
				rol.equals("ALUMNO") ? u.getDniApoderado() : null, u.getFechaNacimiento());
	}

	public void actualizarUsuario(Integer id, UsuarioDTO u) {
		unUsuario(id);
		validar(u, id);
		String clave = null;
		if (u.getPassword() != null && !u.getPassword().isBlank()) {
			if (u.getPassword().length() < 6) {
				throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña debe tener al menos 6 caracteres");
			}
			clave = passwordEncoder.encode(u.getPassword());
		}
		Integer estado = u.getEstado() == null ? 1 : u.getEstado();
		usuarioRepo.actualizarUsuario(id, u.getDni(), u.getNombre(), u.getApellido(), u.getEmail(), clave,
				u.getIdRol(), estado, u.getEspecialidad(), u.getGradoAcademico(), u.getTelefono(),
				u.getDniApoderado(), u.getFechaNacimiento());
	}

	public void eliminarUsuario(Integer id, Integer idUsuarioSesion) {
		unUsuario(id);
		if (id.equals(idUsuarioSesion)) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No puede eliminar su propio usuario");
		}
		usuarioRepo.eliminarUsuario(id);
	}

	// lo usa el validador asincrono del formulario mientras se escribe
	public boolean existeDato(String campo, String valor, Integer id) {
		if (campo.equals("dni")) {
			return usuarioRepo.contarDni(valor, id) > 0;
		}
		if (campo.equals("email")) {
			return usuarioRepo.contarEmail(valor, id) > 0;
		}
		throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Campo no válido");
	}

	private void validar(UsuarioDTO u, Integer id) {
		if (usuarioRepo.contarDni(u.getDni(), id) > 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El DNI ya está registrado");
		}
		if (usuarioRepo.contarEmail(u.getEmail(), id) > 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El correo ya está registrado");
		}
		String rol = nombreRol(u.getIdRol());
		if (rol.equals("ALUMNO") && u.getDniApoderado() != null && !u.getDniApoderado().isBlank()
				&& !u.getDniApoderado().matches("\\d{8}")) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El DNI del apoderado debe tener 8 dígitos");
		}
	}

	private String nombreRol(Integer idRol) {
		Rol r = rolRepo.findById(idRol).orElse(null);
		if (r == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El rol seleccionado no existe");
		}
		return r.getNombreRol();
	}

	private UsuarioDTO convertir(Usuario u) {
		UsuarioDTO dto = new UsuarioDTO();
		dto.setIdUsuario(u.getIdUsuario());
		dto.setDni(u.getDni());
		dto.setNombre(u.getNombre());
		dto.setApellido(u.getApellido());
		dto.setEmail(u.getEmail());
		dto.setIdRol(u.getIdRol());
		dto.setNombreRol(u.getRol().getNombreRol());
		dto.setEstado(u.getEstado());
		dto.setFechaCreacion(u.getFechaCreacion());

		Docente d = docenteRepo.buscarPorUsuario(u.getIdUsuario());
		if (d != null && dto.getNombreRol().equals("DOCENTE")) {
			dto.setIdDocente(d.getIdDocente());
			dto.setEspecialidad(d.getEspecialidad());
			dto.setGradoAcademico(d.getGradoAcademico());
			dto.setTelefono(d.getTelefono());
		}
		Alumno a = alumnoRepo.buscarPorUsuario(u.getIdUsuario());
		if (a != null && dto.getNombreRol().equals("ALUMNO")) {
			dto.setIdAlumno(a.getIdAlumno());
			dto.setDniApoderado(a.getDniApoderado());
			dto.setFechaNacimiento(a.getFechaNacimiento());
			dto.setTelefono(a.getTelefono());
		}
		return dto;
	}
}
