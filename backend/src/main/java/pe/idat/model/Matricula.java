package pe.idat.model;

import java.time.LocalDate;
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
@Table(name="matricula")
public class Matricula {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="id_matricula")
	private Integer idMatricula;

	@NotNull(message = "Seleccione un alumno")
	@Column(name="id_alumno")
	private Integer idAlumno;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_alumno", insertable = false, updatable = false)
	private Alumno alumno;

	@NotNull(message = "Seleccione una sección")
	@Column(name="id_seccion")
	private Integer idSeccion;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name="id_seccion", insertable = false, updatable = false)
	private Seccion seccion;

	@NotNull(message = "La fecha de matrícula es obligatoria")
	@Column(name="fecha_matricula")
	private LocalDate fechaMatricula;

	@Column(name="estado")
	private Integer estado;

	public Matricula() {
		
	}

	public Integer getIdMatricula() {
		return idMatricula;
	}

	public void setIdMatricula(Integer idMatricula) {
		this.idMatricula = idMatricula;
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

	public Integer getIdSeccion() {
		return idSeccion;
	}

	public void setIdSeccion(Integer idSeccion) {
		this.idSeccion = idSeccion;
	}

	public Seccion getSeccion() {
		return seccion;
	}

	public void setSeccion(Seccion seccion) {
		this.seccion = seccion;
	}

	public LocalDate getFechaMatricula() {
		return fechaMatricula;
	}

	public void setFechaMatricula(LocalDate fechaMatricula) {
		this.fechaMatricula = fechaMatricula;
	}

	public Integer getEstado() {
		return estado;
	}

	public void setEstado(Integer estado) {
		this.estado = estado;
	}
}
