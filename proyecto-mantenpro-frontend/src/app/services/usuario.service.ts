import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Usuario, UsuarioPayload } from '../model/entidades';

@Service()
export class UsuarioService extends CrudService<Usuario, UsuarioPayload> {
    protected readonly endpoint = 'usuarios';
}
