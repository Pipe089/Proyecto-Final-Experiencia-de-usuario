import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { SearchService } from '../../services/search';

interface Pelicula {
  nombre: string;
  anio: number;
  genero: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent implements OnInit {
  usuario: any = null;

  peliculasFiltradas: Pelicula[] = [];

  peliculas: Pelicula[] = [
    { nombre: 'Scarface', anio: 1983, genero: 'Drama / Crimen', precio: 25000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/scarface-798722679-mmed.jpg' },
    { nombre: 'Mortal Kombat', anio: 2021, genero: 'Acción / Aventura', precio: 27000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/mortal_kombat-245960455-mmed.jpg' },
    { nombre: 'Super Mario Bros', anio: 2023, genero: 'Acción / Aventura', precio: 30000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/the_super_mario_bros_movie-521125124-mmed.jpg' },
    { nombre: 'Five Nights at Freddy', anio: 2023, genero: 'Ficción / Terror', precio: 28000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/five_nights_at_freddy_s-328211281-mmed.jpg' },
    { nombre: 'Super Mario Galaxy', anio: 2026, genero: 'Acción / Aventura', precio: 45000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/the_super_mario_galaxy_movie-394563405-mmed.jpg' },
    { nombre: 'Deadpool & Wolverine', anio: 2024, genero: 'Acción / Aventura', precio: 22000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/deadpool_wolverine-864471588-mmed.jpg' },
    { nombre: 'Mad Max: Fury Road', anio: 2015, genero: 'Acción / Ficción', precio: 18000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/mad_max_fury_road-429261909-mmed.jpg' },
    { nombre: 'Shutter Island', anio: 2010, genero: 'Thriller psicológico', precio: 20000, imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/shutter_island-982808260-mmed.jpg' },
  ];

  constructor(
    private auth: AuthService,
    private router: Router,
    private search: SearchService
  ) { }

  ngOnInit() {
    // mostrar todas al inicio
    this.peliculasFiltradas = this.peliculas;

    // escuchar la búsqueda del navbar
    this.search.search$.subscribe(texto => {
      this.filtrarPeliculas(texto);
    });

    // autenticación
    this.auth.usuario$.subscribe({
      next: (data) => {
        this.usuario = data;
        if (!this.usuario) this.router.navigate(['/login']);
      },
      error: () => this.router.navigate(['/login'])
    });
  }

  filtrarPeliculas(texto: string) {
    const t = texto.toLowerCase().trim();

    this.peliculasFiltradas = this.peliculas.filter(p =>
      p.nombre.toLowerCase().includes(t) ||
      p.genero.toLowerCase().includes(t) ||
      p.anio.toString().includes(t)
    );
  }

  logout() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}




