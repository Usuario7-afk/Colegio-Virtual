package pe.idat;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GenerarClave {

	public static void main(String[] args) {
		BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
		String[] claves = args.length > 0 ? args : new String[] { "Admin123", "Docente123", "Alumno123" };
		for (String clave : claves) {
			System.out.println(clave + " = " + encoder.encode(clave));
		}
	}
}
