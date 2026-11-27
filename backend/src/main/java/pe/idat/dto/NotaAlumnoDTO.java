package pe.idat.dto;

import java.math.BigDecimal;
import java.util.List;
import pe.idat.model.NotaCurso;

public class NotaAlumnoDTO {

	private Integer idAlumno;
	private String dni;
	private String alumno;
	private List<NotaCurso> notas;
	private BigDecimal sumaPonderacion;
	private BigDecimal promedio;

	public NotaAlumnoDTO(Integer idAlumno, String dni, String alumno, List<NotaCurso> notas,
			BigDecimal sumaPonderacion, BigDecimal promedio) {
		this.idAlumno = idAlumno;
		this.dni = dni;
		this.alumno = alumno;
		this.notas = notas;
		this.sumaPonderacion = sumaPonderacion;
		this.promedio = promedio;
	}

	public Integer getIdAlumno() {
		return idAlumno;
	}

	public String getDni() {
		return dni;
	}

	public String getAlumno() {
		return alumno;
	}

	public List<NotaCurso> getNotas() {
		return notas;
	}

	public BigDecimal getSumaPonderacion() {
		return sumaPonderacion;
	}

	public BigDecimal getPromedio() {
		return promedio;
	}
}
