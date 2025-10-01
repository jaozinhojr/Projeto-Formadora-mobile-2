// Arquivo: src/main.ts (VERSÃO FINAL E CORRETA PARA O SEU PROJETO)

import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
// 1. Importe 'Routes' e 'provideRouter'
import { RouteReuseStrategy, Routes, provideRouter } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

// 2. Importe o 'provideHttpClient' para a API
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

if (environment.production ) {
  enableProdMode();
}

// 3. DEFINA AS ROTAS AQUI DENTRO DO MAIN.TS
const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./app/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'identificacao',
    loadComponent: () => import('./app/identificacao/identificacao.page').then(m => m.IdentificacaoPage),
  },
  {
    path: 'api',
    loadComponent: () => import('./app/api/api.page').then(m => m.ApiPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];

// 4. INICIALIZE O APP COM TODAS AS CONFIGURAÇÕES
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    // Passe a variável 'routes' que você acabou de criar
    provideRouter(routes),
    // E adicione o provider para a API
    provideHttpClient(),
  ],
});

