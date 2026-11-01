import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { colorEstadoOrden } from '../../shared/estados';
import { Maquina, OrdenMantenimiento, Repuesto, Tecnico } from '../../model/entidades';
import { MaquinaService } from '../../services/maquina.service';
import { OrdenService } from '../../services/orden.service';
import { RepuestoService } from '../../services/repuesto.service';
import { TecnicoService } from '../../services/tecnico.service';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, PageHeader],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private maquinasService = inject(MaquinaService);
  private ordenesService = inject(OrdenService);
  private repuestosService = inject(RepuestoService);
  private tecnicosService = inject(TecnicoService);

  cargando = signal(true);
  maquinas = signal<Maquina[]>([]);
  ordenes = signal<OrdenMantenimiento[]>([]);
  repuestos = signal<Repuesto[]>([]);
  tecnicos = signal<Tecnico[]>([]);

  operativas = computed(() => this.maquinas().filter(m => m.estado === 'Operativa').length);
  ordenesAbiertas = computed(() => this.ordenes().filter(o => o.estado === 'Pendiente' || o.estado === 'En proceso').length);
  stockBajo = computed(() => this.repuestos().filter(r => r.stock <= 5));
  recientes = computed(() => [...this.ordenes()].sort((a, b) => (b.id ?? 0) - (a.id ?? 0)).slice(0, 5));

  colorEstado = colorEstadoOrden;

  ngOnInit() {
    forkJoin({
      m: this.maquinasService.listar(),
      o: this.ordenesService.listar(),
      r: this.repuestosService.listar(),
      t: this.tecnicosService.listar(),
    }).subscribe({
      next: ({ m, o, r, t }) => {
        this.maquinas.set(m);
        this.ordenes.set(o);
        this.repuestos.set(r);
        this.tecnicos.set(t);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }
}
