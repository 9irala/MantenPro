import { Component, inject } from '@angular/core';
import { DataTable, Columna } from '../../shared/data-table/data-table';
import { PageHeader } from '../../shared/page-header/page-header';
import { ListaBase } from '../../shared/lista-base';
import { Usuario, UsuarioPayload } from '../../model/entidades';
import { UsuarioService } from '../../services/usuario.service';
import { LoginService } from '../../services/login.service';
import { NotificacionService } from '../../services/notificacion.service';

@Component({
  selector: 'app-usuario-list',
  imports: [PageHeader, DataTable],
  template: `
    <app-page-header titulo="Usuarios" subtitulo="Cuentas con acceso al sistema"
      rutaNuevo="/intranet/usuarios/nuevo" textoBoton="Nuevo usuario" />
    <app-data-table [columnas]="columnas" [filas]="items()" [cargando]="cargando()"
      (editar)="editar($event)" (eliminar)="eliminar($event)" />
  `,
})
export class UsuarioList extends ListaBase<Usuario, UsuarioPayload> {
  protected servicio = inject(UsuarioService);
  private login = inject(LoginService);
  private avisos = inject(NotificacionService);
  protected ruta = '/intranet/usuarios';
  protected entidad = 'al usuario';
  protected describir = (u: Usuario) => u.email;

  columnas: Columna<Usuario>[] = [
    { titulo: 'Nombre', valor: u => u.nombre },
    { titulo: 'Correo', valor: u => u.email },
    { titulo: 'Rol', valor: u => u.role, badge: u => (u.role === 'ADMIN' ? 'primary' : 'secondary') },
  ];

  /** No se permite borrar la cuenta con la que se está conectado */
  override async eliminar(usuario: Usuario) {
    if (usuario.email.toLowerCase() === this.login.getEmail().toLowerCase()) {
      this.avisos.aviso('No puedes eliminar tu propia cuenta mientras estás conectado.');
      return;
    }
    await super.eliminar(usuario);
  }
}
