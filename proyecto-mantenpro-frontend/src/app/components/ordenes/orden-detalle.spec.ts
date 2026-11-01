import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { OrdenDetalle } from './orden-detalle';

const API = 'http://localhost:8080/api';
const maquina = { id: 1, nombre: 'Compresor A3', modelo: 'CX', numeroSerie: 'SN-1', fechaCompra: null, estado: 'Operativa', tipoMaquina: { id: 1, nombre: 'Compresor', descripcion: null } };
const tecnico = { id: 1, nombre: 'Juan', especialidad: 'Electricidad', telefono: null };
const orden = (id: number) => ({ id, tipo: 'Preventivo', descripcion: 'Revisión general', fechaProgramada: '2026-10-20', fechaRealizada: null, estado: 'Pendiente', maquina, tecnico });
const prov = { id: 1, nombre: 'Prov', contacto: null, telefono: null, email: null };
const repuesto = (id: number, precio: number) => ({ id, nombre: 'Rep ' + id, codigo: 'R-' + id, stock: 10, precioUnitario: precio, proveedor: prov });
const usuario = { id: 7, nombre: 'Ana', email: 'ana@x.com', role: 'USER' };

describe('OrdenDetalle', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    document.cookie = 'jwt_email=ana@x.com; path=/';
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '5' } } } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  function crear() {
    const fixture = TestBed.createComponent(OrdenDetalle);
    fixture.detectChanges();
    http.expectOne(`${API}/ordenes/5`).flush(orden(5));
    http.expectOne(`${API}/orden-repuestos`).flush([
      { id: 1, cantidad: 2, orden: orden(5), repuesto: repuesto(1, 10) },
      { id: 2, cantidad: 1, orden: orden(9), repuesto: repuesto(2, 99) }, // de otra orden
    ]);
    http.expectOne(`${API}/comentarios`).flush([
      { id: 1, texto: 'Primero', fechaHora: '2026-10-15T09:00:00', orden: orden(5), usuario },
      { id: 2, texto: 'Otro', fechaHora: '2026-10-15T10:00:00', orden: orden(9), usuario },
      { id: 3, texto: 'Segundo', fechaHora: '2026-10-15T11:00:00', orden: orden(5), usuario },
    ]);
    http.expectOne(`${API}/repuestos`).flush([repuesto(1, 10), repuesto(2, 99), repuesto(3, 5)]);
    http.expectOne(`${API}/usuarios`).flush([{ id: 1, nombre: 'Otro', email: 'otro@x.com', role: 'ADMIN' }, usuario]);
    return fixture.componentInstance;
  }

  it('muestra solo los repuestos y comentarios de la orden, y calcula el costo', () => {
    const c = crear();
    expect(c.usados().length).toBe(1);
    expect(c.costoTotal()).toBe(20);
    expect(c.comentarios().map(x => x.texto)).toEqual(['Segundo', 'Primero']); // más reciente primero
    expect(c.usuario()?.id).toBe(7);
    expect(c.disponibles().map(r => r.id)).toEqual([2, 3]); // el 1 ya está usado
  });

  it('publica un comentario con orden, usuario y fecha', () => {
    const c = crear();
    c.formComentario.setValue({ texto: 'Cambié la correa' });
    c.publicarComentario();
    const req = http.expectOne(r => r.method === 'POST' && r.url === `${API}/comentarios`);
    expect(req.request.body.texto).toBe('Cambié la correa');
    expect(req.request.body.orden).toEqual({ id: 5 });
    expect(req.request.body.usuario).toEqual({ id: 7 });
    expect(req.request.body.fechaHora).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);
  });

  it('no envía un comentario inválido', () => {
    const c = crear();
    c.formComentario.setValue({ texto: 'a' });
    c.publicarComentario();
    http.expectNone(`${API}/comentarios`);
  });

  it('agrega un repuesto a la orden', () => {
    const c = crear();
    c.formRepuesto.setValue({ repuestoId: 3, cantidad: 4 });
    c.agregarRepuesto();
    const req = http.expectOne(r => r.method === 'POST' && r.url === `${API}/orden-repuestos`);
    expect(req.request.body).toEqual({ cantidad: 4, orden: { id: 5 }, repuesto: { id: 3 } });

    // el backend descuenta stock: la pantalla vuelve a leer los repuestos usados y el inventario
    req.flush({});
    http.expectOne(`${API}/orden-repuestos`).flush([]);
    http.expectOne(`${API}/repuestos`).flush([{ ...repuesto(3, 5), stock: 6 }]);
    expect(c.repuestos()[0].stock).toBe(6);
  });
});
