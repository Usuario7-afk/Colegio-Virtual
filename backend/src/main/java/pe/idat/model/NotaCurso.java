package pe.idat.model;

import java.math.BigDecimal;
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
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name="nota_curso")
public class NotaCurso {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="id_nota")
	private Integer idNota;

	@Column(name="id_curso")
	private Integer idCurso;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_curso", insertable = false, updatable = false)
	private Curso curso;

	@Column(name="id_alumno")
	private Integer idAlumno;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_alumno", insertable = false, updatable = false)
	private Alumno alumno;

	@NotBlank(message = "El nombre de la evaluación es obligatorio")
	@Column(name="nombre_evaluacion")
	private String nombreEvaluacion;

	@NotNull(message = "La calificación es obligatoria")
	@DecimalMin(value = "0", message = "La calificación mínima es 0")
	@DecimalMax(value = "20", message = "La calificación máxima es 20")
	@Column(name="calificacion")
	private BigDecimal calificacion;

	@NotNull(message = "La ponderación es obligatoria")
	@DecimalMin(value = "1", message = "La ponderación mínima es 1")
	@DecimalMax(value = "100", message = "La ponderación máxima es 100")
	@Column(name="ponderacion")
	private BigDecimal ponderacion;

	@Column(name="fecha_registro", insertable = false, updatable = false)
	private LocalDateTime fechaRegistro;

	public NotaCurso() {
		
	}

	public Integer getIdNota() {
		return idNota;
	}

	public void setIdNota(Integer idNota) {
		this.idNota = idNota;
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

	public Integer getIdAlumno() {
		return idAlumno;
	}

	public void setIdAlumno(Integer idAlumno) {
		this.idAlumno = idAlumno;
	}

	public Alumno getAlumno() {
		return alumno;
	}

	public void setAlumno(Alumno alumno) {
		this.alumno = alumno;
	}

	public String getNombreEvaluacion() {
		return nombreEvaluacion;
	}

	public void setNombreEvaluacion(String nombreEvaluacion) {
		this.nombreEvaluacion = nombreEvaluacion;
	}

	public BigDecimal getCalificacion() {
		return calificacion;
	}

	public void setCalificacion(BigDecimal calificacion) {
		this.calificacion = calificacion;
	}

	public BigDecimal getPonderacion() {
		return ponderacion;
	}

	public void setPonderacion(BigDecimal ponderacion) {
		this.ponderacion = ponderacion;
	}

	public LocalDateTime getFechaRegistro() {
		return fechaRegistro;
	}

	public void setFechaRegistro(LocalDateTime fechaRegistro) {
		this.fechaRegistro = fechaRegistro;
	}
}
