import { Routes } from '@angular/router';
import path from 'node:path';
import { Home } from './home/home';
import { Detalhes } from './detalhes/detalhes';

export const routes: Routes = [
       {     path: '', component: Home },
       { path: 'detalhes/:id', component: Detalhes }, // Página de detalhes com id
      

];
