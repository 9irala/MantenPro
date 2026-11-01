import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { construirMigas, Header } from './header';

describe('construirMigas', () => {
  it('el dashboard no tiene migas', () => {
    expect(construirMigas('/intranet')).toEqual([]);
  });

  it('un listado tiene una miga activa', () => {
    expect(construirMigas('/intranet/maquinas')).toEqual([{ texto: 'Máquinas', ruta: '/intranet/maquinas', ultimo: true }]);
  });

  it('un formulario de edición omite el id', () => {
    const migas = construirMigas('/intranet/maquinas/3/editar');
    expect(migas.map(m => m.texto)).toEqual(['Máquinas', 'Editar']);
    expect(migas[0].ultimo).toBe(false);
    expect(migas[1].ultimo).toBe(true);
  });

  it('el detalle de una orden muestra su número', () => {
    expect(construirMigas('/intranet/ordenes/5').map(m => m.texto)).toEqual(['Órdenes', 'Orden #5']);
    expect(construirMigas('/intranet/ordenes/5/editar').map(m => m.texto)).toEqual(['Órdenes', 'Orden #5', 'Editar']);
  });

  it('ignora parámetros de consulta', () => {
    expect(construirMigas('/intranet/tecnicos?x=1').map(m => m.texto)).toEqual(['Técnicos']);
  });
});

describe('Header', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    document.cookie = 'jwt_email=ana@x.com; path=/';
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  function crear() {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    http.expectOne('http://localhost:8080/api/usuarios').flush([
      { id: 7, nombre: 'Ana Pérez', email: 'ana@x.com', role: 'ADMIN' },
    ]);
    fixture.detectChanges();
    return fixture;
  }

  it('muestra el nombre, las iniciales y el rol del usuario conectado', () => {
    const c = crear().componentInstance;
    expect(c.nombre()).toBe('Ana Pérez');
    expect(c.iniciales()).toBe('AP');
    expect(c.rol()).toBe('Administrador');
  });

  it('abre y cierra el menú del usuario', () => {
    const fixture = crear();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.menu-usuario')).toBeNull();

    (el.querySelector('.btn-usuario') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.menu-usuario')).not.toBeNull();

    document.body.click(); // clic fuera
    fixture.detectChanges();
    expect(el.querySelector('.menu-usuario')).toBeNull();
  });

  it('cerrar sesión borra la cookie y vuelve al login', async () => {
    const fixture = crear();
    const router = TestBed.inject(Router);
    const navegar = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    fixture.componentInstance.cerrarSesion();
    expect(document.cookie).not.toContain('jwt_email=ana');
    expect(navegar).toHaveBeenCalledWith(['/login']);
  });
});
