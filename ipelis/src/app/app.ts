import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './services/auth';
import { SearchService } from './services/search';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  usuario: any = null;

  constructor(
    public auth: AuthService,
    private router: Router,
    private search: SearchService        
  ) {
    this.auth.usuario$.subscribe((data) => {
      this.usuario = data;
    });
  }

  logout() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }

  actualizarBusqueda(event: any) {
    const texto = event.target.value;
    this.search.updateSearch(texto);
  }
}




