package pe.idat.controller;

import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class ManejadorErrores {

	@ExceptionHandler(ResponseStatusException.class)
	public ResponseEntity<Map<String, Object>> errorEstado(ResponseStatusException e) {
		return ResponseEntity.status(e.getStatusCode())
				.body(Map.of("estado", e.getStatusCode().value(), "mensaje", e.getReason()));
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, Object>> errorValidacion(MethodArgumentNotValidException e) {
		String mensaje = e.getBindingResult().getFieldErrors().get(0).getDefaultMessage();
		return ResponseEntity.badRequest().body(Map.of("estado", 400, "mensaje", mensaje));
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<Map<String, Object>> errorDatos(DataIntegrityViolationException e) {
		return ResponseEntity.badRequest()
				.body(Map.of("estado", 400, "mensaje", "Los datos ya existen o no son válidos (DNI o correo repetido)"));
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> errorGeneral(Exception e) {
		System.out.println("Error: " + e.getMessage());
		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
				.body(Map.of("estado", 500, "mensaje", "Ocurrió un error en el servidor"));
	}
}
