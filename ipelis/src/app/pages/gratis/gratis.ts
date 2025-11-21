import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchService } from '../../services/search';

@Component({
  selector: 'app-gratis',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gratis.html',
  styleUrl: './gratis.css'
})
export class Gratis implements OnInit {

  peliculasFiltradas: any[] = [];

  peliculasGratis = [
    { titulo: 'Harry Potter y el prisionero de Azkaban', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/harry_potter_and_the_prisoner_of_azkaban_harry_potter_3-876411525-mmed.jpg' },
    { titulo: 'Drácula', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/dracula_a_love_tale-553481403-mmed.jpg' },
    { titulo: 'Garfield: La película', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/the_garfield_movie-947420160-mmed.jpg' },
    { titulo: 'Los Simpson: La película', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/the_simpsons_movie-136022113-mmed.jpg' },
    { titulo: 'Titanic', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/titanic-321994924-mmed.jpg' },
    { titulo: 'Sonic: la película', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/sonic_the_hedgehog-730493692-mmed.jpg' },
    { titulo: 'Spider-Man', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/spider_man-945131720-mmed.jpg' },
    { titulo: 'San Andrés', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/san_andreas-397400007-mmed.jpg' },
    { titulo: 'Resident Evil', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/resident_evil-587544510-mmed.jpg' },
    { titulo: 'A 47 metros', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/47_meters_down-464595882-mmed.jpg' },
    { titulo: 'El padrino. Parte III', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/the_godfather_part_iii-171971720-mmed.jpg' },
    { titulo: 'No se aceptan devoluciones', imagen: 'https://images.weserv.nl/?url=pics.filmaffinity.com/no_se_aceptan_devoluciones-966231091-mmed.jpg' },
  ];

  constructor(private search: SearchService) { }

  ngOnInit() {

    this.peliculasFiltradas = this.peliculasGratis;

    this.search.search$.subscribe((texto: string) => {
      this.filtrarPeliculas(texto);
    });

  }

  filtrarPeliculas(texto: string) {
    const t = texto.toLowerCase().trim();

    this.peliculasFiltradas = this.peliculasGratis.filter(p =>
      p.titulo.toLowerCase().includes(t)
    );
  }
}

