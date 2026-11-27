import { NombreRol } from './rol.model';

export interface OpcionMenu {
  texto: string;
  ruta: string;
  icono: string;
  roles: NombreRol[];
}
