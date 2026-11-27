package pe.idat.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name="seccion")
public class Seccion {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="id_seccion")
	private Integer idSeccion;

	@NotBlank(message = "El nombre de la sección es obligatorio")
	@Column(name="nombre_seccion")
	private String nombreSeccion;

	@NotBlank(message = "El periodo académico es obligatorio")
	@Column(name="periodo_academico")
	private String periodoAcademico;

	@NotNull(message = "La capacidad es obligatoria")
	@Min(value = 1, message = "La capacidad debe ser mayor a 0")
	@Column(name="capacidad_maxima")
	private Integer capacidadMaxima;

	@Column(name="estado")
	private Integer estado;

	public Seccion() {
		
	}

	public Integer getIdSeccion() {
		return idSeccion;
	}

	public void setIdSeccion(Integer idSeccion) {
		this.idSeccion = idSeccion;
	}

	public String getNombreSeccion() {
		return nombreSeccion;
	}

	public void setNombreSeccion(String nombreSeccion) {
		this.nombreSeccion = nombreSeccion;
	}

	public String getPeriodoAcademico() {
		return periodoAcademico;
	}

	public void setPeriodoAcademico(String periodoAcademico) {
		this.periodoAcademico = periodoAcademico;
	}

	public Integer getCapacidadMaxima() {
		return capacidadMaxima;
	}

	public void setCapacidadMaxima(Integer capacidadMaxima) {
		this.capacidadMaxima = capacidadMaxima;
	}

	public Integer getEstado() {
		return estado;
	}

	public void setEstado(Integer estado) {
		this.estado = estado;
	}
}
