import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './acerca.html',
  styleUrls: ['./acerca.css']
})
export class Acerca {

  desarrolladores = [
    { nombre: "Harold Fernando Cordoba", rol: "Frontend Developer" },
    { nombre: "Andrés Felipe Leiton", rol: "Backend Developer" },
    { nombre: "Ruth Marisol Chalapud", rol: "UI/UX Designer" }
  ];

  compania = "SurCloud Software";
  universidad = "Universidad de Nariño";

}

