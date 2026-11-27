package pe.idat.service;

import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import pe.idat.dto.LoginRequest;
import pe.idat.dto.LoginResponse;
import pe.idat.model.Usuario;
import pe.idat.repositorio.UsuarioRepository;
import pe.idat.seguridad.JwtUtil;

@Service
public class AuthService {

	@Autowired
	private UsuarioRepository usuarioRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private JwtUtil jwtUtil;

	public LoginResponse login(LoginRequest datos) {
		Usuario u = usuarioRepo.buscarPorEmail(datos.getEmail().trim());

		if (u == null || !passwordEncoder.matches(datos.getPassword(), u.getPasswordHash())) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos");
		}
		if (u.getEstado() == null || u.getEstado() == 0) {
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "El usuario está inactivo");
		}

		Date expira = jwtUtil.calcularExpiracion();
		String token = jwtUtil.generarToken(u, expira);

		return new LoginResponse(token, u.getIdUsuario(), u.getNombre(), u.getApellido(), u.getEmail(),
				u.getRol().getNombreRol(), expira.getTime());
	}
}
