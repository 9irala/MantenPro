import { Service } from '@angular/core';
import { CrudService } from './crud.service';
import { Tecnico } from '../model/entidades';

@Service()
export class TecnicoService extends CrudService<Tecnico, Tecnico> {
    protected readonly endpoint = 'tecnicos';
}
