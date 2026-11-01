import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { OrdenMantenimiento, OrdenPayload } from '../model/entidades';

@Service()
export class OrdenService extends CrudService<OrdenMantenimiento, OrdenPayload> {
    protected readonly endpoint = 'ordenes';
}
