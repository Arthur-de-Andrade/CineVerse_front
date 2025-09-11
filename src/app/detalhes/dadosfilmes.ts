import { Injectable } from '@angular/core';
import { Filme } from './detalhes-filmes';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {
  filmes: Filme[] = [
    { id: 1, titulo: 'Filme A', descricao: 'Descrição do Filme A', poster: '' },
    { id: 2, titulo: 'Filme B', descricao: 'Descrição do Filme B', poster: 'urlB' },
  ];

  getFilmeById(id: number): Filme | undefined {
    return this.filmes.find(f => f.id === id);
  }
}
