package pe.idat.seguridad;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import jakarta.servlet.http.HttpServletResponse;

@Configuration
public class SecurityConfig {

	@Autowired
	private JwtFiltro jwtFiltro;

	@Bean
	public SecurityFilterChain filtro(HttpSecurity http) throws Exception {
		http.csrf(csrf -> csrf.disable())
			.cors(Customizer.withDefaults())
			.sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
			.authorizeHttpRequests(auth -> auth
				.requestMatchers("/auth/**", "/error").permitAll()
				.requestMatchers("/docente/listar", "/alumno/listar").hasRole("ADMIN")
				.requestMatchers("/usuario/**", "/rol/**", "/curso/**", "/seccion/**",
						"/matricula/**", "/asignacion/**", "/reporte/**").hasRole("ADMIN")
				.requestMatchers("/docente/**", "/nota/**").hasRole("DOCENTE")
				.requestMatchers("/alumno/**").hasRole("ALUMNO")
				.anyRequest().authenticated())
			.exceptionHandling(e -> e
				.authenticationEntryPoint((request, response, ex) -> {
					Object error = request.getAttribute("errorToken");
					String mensaje = error != null ? error.toString() : "Debe iniciar sesión";
					escribirError(response, HttpStatus.UNAUTHORIZED.value(), mensaje);
				})
				.accessDeniedHandler((request, response, ex) ->
					escribirError(response, HttpStatus.FORBIDDEN.value(), "No tiene permiso para este recurso")))
			.addFilterBefore(jwtFiltro, UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}

	private void escribirError(HttpServletResponse response, int estado, String mensaje) throws java.io.IOException {
		response.setStatus(estado);
		response.setContentType("application/json;charset=UTF-8");
		response.getWriter().write("{\"estado\":" + estado + ",\"mensaje\":\"" + mensaje + "\"}");
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	// evita que Spring cree el usuario por defecto, el login lo maneja AuthService
	@Bean
	public UserDetailsService userDetailsService() {
		return username -> {
			throw new UsernameNotFoundException(username);
		};
	}

	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration config = new CorsConfiguration();
		config.setAllowedOrigins(List.of("http://localhost:4200"));
		config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
		config.setAllowedHeaders(List.of("Authorization", "Content-Type"));

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", config);
		return source;
	}
}
