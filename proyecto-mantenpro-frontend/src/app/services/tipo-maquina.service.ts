import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { TipoMaquina } from '../model/entidades';

@Service()
export class TipoMaquinaService extends CrudService<TipoMaquina, TipoMaquina> {
    protected readonly endpoint = 'tipos-maquina';
}
