package pe.idat.model;

import java.time.LocalDateTime;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name="asignacion_curso")
public class AsignacionCurso {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="id_asignacion")
	private Integer idAsignacion;

	@NotNull(message = "Seleccione un docente")
	@Column(name="id_docente")
	private Integer idDocente;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_docente", insertable = false, updatable = false)
	private Docente docente;

	@NotNull(message = "Seleccione un curso")
	@Column(name="id_curso")
	private Integer idCurso;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_curso", insertable = false, updatable = false)
	private Curso curso;

	@Column(name="estado")
	private Integer estado;

	@Column(name="fecha_asignacion", insertable = false, updatable = false)
	private LocalDateTime fechaAsignacion;

	public AsignacionCurso() {
		
	}

	public Integer getIdAsignacion() {
		return idAsignacion;
	}

	public void setIdAsignacion(Integer idAsignacion) {
		this.idAsignacion = idAsignacion;
	}

	public Integer getIdDocente() {
		return idDocente;
	}

	public void setIdDocente(Integer idDocente) {
		this.idDocente = idDocente;
	}

	public Docente getDocente() {
		return docente;
	}

	public void setDocente(Docente docente) {
		this.docente = docente;
	}

	public Integer getIdCurso() {
		return idCurso;
	}

	public void setIdCurso(Integer idCurso) {
		this.idCurso = idCurso;
	}

	public Curso getCurso() {
		return curso;
	}

	public void setCurso(Curso curso) {
		this.curso = curso;
	}

	public Integer getEstado() {
		return estado;
	}

	public void setEstado(Integer estado) {
		this.estado = estado;
	}

	public LocalDateTime getFechaAsignacion() {
		return fechaAsignacion;
	}

	public void setFechaAsignacion(LocalDateTime fechaAsignacion) {
		this.fechaAsignacion = fechaAsignacion;
	}
}
