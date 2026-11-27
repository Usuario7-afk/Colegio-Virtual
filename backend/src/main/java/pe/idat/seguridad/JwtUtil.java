package pe.idat.seguridad;

import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import pe.idat.model.Usuario;

@Component
public class JwtUtil {

	@Value("${jwt.secreto}")
	private String secreto;

	@Value("${jwt.expiracion}")
	private Long expiracion;

	private SecretKey getClave() {
		return Keys.hmacShaKeyFor(secreto.getBytes(StandardCharsets.UTF_8));
	}

	public Date calcularExpiracion() {
		return new Date(System.currentTimeMillis() + expiracion);
	}

	public String generarToken(Usuario u, Date expira) {
		return Jwts.builder()
				.subject(u.getEmail())
				.claim("id", u.getIdUsuario())
				.claim("rol", u.getRol().getNombreRol())
				.claim("nombre", u.getNombre() + " " + u.getApellido())
				.issuedAt(new Date())
				.expiration(expira)
				.signWith(getClave())
				.compact();
	}

	// lanza excepcion si el token esta vencido o mal firmado
	public Claims leerToken(String token) {
		return Jwts.parser()
				.verifyWith(getClave())
				.build()
				.parseSignedClaims(token)
				.getPayload();
	}
}
