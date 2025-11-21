import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { CatalogoComponent } from './pages/catalogo/catalogo';
import { authRedirectGuard } from './guards/auth-redirect-guard';
import { Inicio } from './pages/inicio/inicio';
import { Gratis } from './pages/gratis/gratis';
import { Acerca } from './pages/acerca/acerca';

export const routes: Routes = [
  // Redirección por defecto
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },

  // Inicio del sitio
  { path: 'inicio', component: Inicio },

  // Páginas
  { path: 'gratis', component: Gratis },
  { path: 'acerca', component: Acerca },

  // Autenticación
  { path: 'login', component: LoginComponent, canActivate: [authRedirectGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [authRedirectGuard] },

  // Catálogo
  { path: 'catalogo', component: CatalogoComponent },

  // Ruta por si no existe
  { path: '**', redirectTo: 'inicio' }
];

