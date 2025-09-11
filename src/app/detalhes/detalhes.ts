import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalhes',
  imports: [],
  templateUrl: './detalhes.html',
  styleUrl: './detalhes.css'
})
export class Detalhes implements OnInit {
  OnInit(): void {
    throw new Error('Method not implemented.');
  }
  filmeId!: Number;

  filmes = [
    { id: 1, titulo: 'Coringa', sinopse: 'Sinopse A', trailer: 'https://youtu.be/621pfj0EfIc?si=nunnmtla389rZaJu' },
    { id: 2, titulo: 'Filme B', sinopse: 'Sinopse B', trailer: 'urlTrailerB' },
  ];

  filme: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.filmeId = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.filmeId); // Aqui você já sabe qual filme mostrar
    // Aqui você pode carregar os dados do filme via JS ou serviço Angular
  }
}
