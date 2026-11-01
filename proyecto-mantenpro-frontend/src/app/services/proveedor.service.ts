import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Proveedor } from '../model/entidades';

@Service()
export class ProveedorService extends CrudService<Proveedor, Proveedor> {
    protected readonly endpoint = 'proveedores';
}
