package pe.idat.dto;

import java.math.BigDecimal;
import java.util.List;
import pe.idat.model.NotaCurso;

public class CursoNotasDTO {

	private Integer idCurso;
	private String curso;
	private String seccion;
	private String docente;
	private List<NotaCurso> notas;
	private BigDecimal promedio;

	public CursoNotasDTO(Integer idCurso, String curso, String seccion, String docente,
			List<NotaCurso> notas, BigDecimal promedio) {
		this.idCurso = idCurso;
		this.curso = curso;
		this.seccion = seccion;
		this.docente = docente;
		this.notas = notas;
		this.promedio = promedio;
	}

	public Integer getIdCurso() {
		return idCurso;
	}

	public String getCurso() {
		return curso;
	}

	public String getSeccion() {
		return seccion;
	}

	public String getDocente() {
		return docente;
	}

	public List<NotaCurso> getNotas() {
		return notas;
	}

	public BigDecimal getPromedio() {
		return promedio;
	}
}
