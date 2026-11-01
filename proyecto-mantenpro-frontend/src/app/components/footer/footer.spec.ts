import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { INFO_PROYECTO } from '../../app.constants';
import { Footer } from './footer';

describe('Footer', () => {
  it('muestra el nombre del sistema, el año, la versión y el ODS', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    const texto = (fixture.nativeElement as HTMLElement).textContent!;

    expect(texto).toContain(INFO_PROYECTO.nombre);
    expect(texto).toContain(String(new Date().getFullYear()));
    expect(texto).toContain(INFO_PROYECTO.version);
    expect(texto).toContain('ODS 9');
    expect(texto).toContain('Dashboard');
  });
});
