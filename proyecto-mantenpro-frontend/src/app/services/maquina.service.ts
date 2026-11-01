import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Maquina, MaquinaPayload } from '../model/entidades';

@Service()
export class MaquinaService extends CrudService<Maquina, MaquinaPayload> {
    protected readonly endpoint = 'maquinas';
}
