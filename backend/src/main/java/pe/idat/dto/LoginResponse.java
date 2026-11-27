package pe.idat.dto;

public class LoginResponse {

	private String token;
	private Integer idUsuario;
	private String nombre;
	private String apellido;
	private String email;
	private String rol;
	private Long expira;

	public LoginResponse(String token, Integer idUsuario, String nombre, String apellido, String email, String rol, Long expira) {
		this.token = token;
		this.idUsuario = idUsuario;
		this.nombre = nombre;
		this.apellido = apellido;
		this.email = email;
		this.rol = rol;
		this.expira = expira;
	}

	public String getToken() {
		return token;
	}

	public Integer getIdUsuario() {
		return idUsuario;
	}

	public String getNombre() {
		return nombre;
	}

	public String getApellido() {
		return apellido;
	}

	public String getEmail() {
		return email;
	}

	public String getRol() {
		return rol;
	}

	public Long getExpira() {
		return expira;
	}
}
