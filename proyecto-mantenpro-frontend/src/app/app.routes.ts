import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Registro } from './components/registro/registro';
import { Intranet } from './components/intranet/intranet';
import { Error404 } from './components/error404/error404';
import { adminGuard, authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', component: Login, title: 'Iniciar sesión | MantenPro', canActivate: [guestGuard] },
    { path: 'login', redirectTo: '' },
    { path: 'registro', component: Registro, title: 'Registro | MantenPro', canActivate: [guestGuard] },
    {
        path: 'intranet',
        component: Intranet,
        canActivate: [authGuard],
        children: [
            { path: '', loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard), title: 'Dashboard | MantenPro' },

            // Máquinas
            { path: 'maquinas', loadComponent: () => import('./components/maquinas/maquina-list').then(m => m.MaquinaList), title: 'Máquinas | MantenPro' },
            { path: 'maquinas/nuevo', loadComponent: () => import('./components/maquinas/maquina-form').then(m => m.MaquinaForm), title: 'Nueva máquina | MantenPro' },
            { path: 'maquinas/:id/editar', loadComponent: () => import('./components/maquinas/maquina-form').then(m => m.MaquinaForm), title: 'Editar máquina | MantenPro' },

            // Tipos de máquina
            { path: 'tipos-maquina', loadComponent: () => import('./components/tipos-maquina/tipo-maquina-list').then(m => m.TipoMaquinaList), title: 'Tipos de máquina | MantenPro' },
            { path: 'tipos-maquina/nuevo', loadComponent: () => import('./components/tipos-maquina/tipo-maquina-form').then(m => m.TipoMaquinaForm), title: 'Nuevo tipo | MantenPro' },
            { path: 'tipos-maquina/:id/editar', loadComponent: () => import('./components/tipos-maquina/tipo-maquina-form').then(m => m.TipoMaquinaForm), title: 'Editar tipo | MantenPro' },

            // Técnicos
            { path: 'tecnicos', loadComponent: () => import('./components/tecnicos/tecnico-list').then(m => m.TecnicoList), title: 'Técnicos | MantenPro' },
            { path: 'tecnicos/nuevo', loadComponent: () => import('./components/tecnicos/tecnico-form').then(m => m.TecnicoForm), title: 'Nuevo técnico | MantenPro' },
            { path: 'tecnicos/:id/editar', loadComponent: () => import('./components/tecnicos/tecnico-form').then(m => m.TecnicoForm), title: 'Editar técnico | MantenPro' },

            // Proveedores
            { path: 'proveedores', loadComponent: () => import('./components/proveedores/proveedor-list').then(m => m.ProveedorList), title: 'Proveedores | MantenPro' },
            { path: 'proveedores/nuevo', loadComponent: () => import('./components/proveedores/proveedor-form').then(m => m.ProveedorForm), title: 'Nuevo proveedor | MantenPro' },
            { path: 'proveedores/:id/editar', loadComponent: () => import('./components/proveedores/proveedor-form').then(m => m.ProveedorForm), title: 'Editar proveedor | MantenPro' },

            // Repuestos
            { path: 'repuestos', loadComponent: () => import('./components/repuestos/repuesto-list').then(m => m.RepuestoList), title: 'Repuestos | MantenPro' },
            { path: 'repuestos/nuevo', loadComponent: () => import('./components/repuestos/repuesto-form').then(m => m.RepuestoForm), title: 'Nuevo repuesto | MantenPro' },
            { path: 'repuestos/:id/editar', loadComponent: () => import('./components/repuestos/repuesto-form').then(m => m.RepuestoForm), title: 'Editar repuesto | MantenPro' },

            // Órdenes de mantenimiento
            { path: 'ordenes', loadComponent: () => import('./components/ordenes/orden-list').then(m => m.OrdenList), title: 'Órdenes | MantenPro' },
            { path: 'ordenes/nuevo', loadComponent: () => import('./components/ordenes/orden-form').then(m => m.OrdenForm), title: 'Nueva orden | MantenPro' },
            { path: 'ordenes/:id', loadComponent: () => import('./components/ordenes/orden-detalle').then(m => m.OrdenDetalle), title: 'Detalle de orden | MantenPro' },
            { path: 'ordenes/:id/editar', loadComponent: () => import('./components/ordenes/orden-form').then(m => m.OrdenForm), title: 'Editar orden | MantenPro' },

            // Usuarios
            {
                path: 'usuarios',
                canActivate: [adminGuard],
                children: [
                { path: '', loadComponent: () => import('./components/usuarios/usuario-list').then(m => m.UsuarioList), title: 'Usuarios | MantenPro' },
                { path: 'nuevo', loadComponent: () => import('./components/usuarios/usuario-form').then(m => m.UsuarioForm), title: 'Nuevo usuario | MantenPro' },
                { path: ':id/editar', loadComponent: () => import('./components/usuarios/usuario-form').then(m => m.UsuarioForm), title: 'Editar usuario | MantenPro' },
                ],
            },
        ],
    },
    { path: '**', component: Error404, title: 'Página no encontrada' },
];
