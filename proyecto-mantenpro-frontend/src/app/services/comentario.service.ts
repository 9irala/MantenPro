import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Comentario, ComentarioPayload } from '../model/entidades';

@Service()
export class ComentarioService extends CrudService<Comentario, ComentarioPayload> {
    protected readonly endpoint = 'comentarios';
}
