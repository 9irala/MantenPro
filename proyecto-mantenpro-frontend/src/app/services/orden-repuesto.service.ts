import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { OrdenRepuesto, OrdenRepuestoPayload } from '../model/entidades';

@Service()
export class OrdenRepuestoService extends CrudService<OrdenRepuesto, OrdenRepuestoPayload> {
    protected readonly endpoint = 'orden-repuestos';
}
