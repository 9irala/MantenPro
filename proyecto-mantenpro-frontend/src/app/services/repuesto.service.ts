import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Repuesto, RepuestoPayload } from '../model/entidades';

@Service()
export class RepuestoService extends CrudService<Repuesto, RepuestoPayload> {
    protected readonly endpoint = 'repuestos';
}
