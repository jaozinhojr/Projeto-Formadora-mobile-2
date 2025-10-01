import { Component, OnInit, inject  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importe os componentes que você precisa
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,IonSpinner,IonList,IonItem,IonLabel} from '@ionic/angular/standalone';
// 1. Importe o HttpClient
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-api',
  templateUrl: './api.page.html',
  styleUrls: ['./api.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,    // Adicione o IonButtons aqui
    IonBackButton,IonSpinner,IonList,IonItem,IonLabel// Adicione o IonBackButton aqui
  ],
})
export class ApiPage implements OnInit {
  // 2. Injete o HttpClient para poder usá-lo
  private http = inject(HttpClient );

  // 3. Crie uma variável para guardar os dados da API
  public pokemons: any[] = [];
  public isLoading = true; // Variável para controlar o "carregando"
  constructor() {}
  

    ngOnInit() { {
    // 4. Chame a API quando a página carregar
    this.http.get('https://pokeapi.co/api/v2/pokemon?limit=15' )
      .subscribe((response: any) => {
        this.pokemons = response.results; // A API retorna os pokémons dentro de 'results'
        this.isLoading = false; // Terminou de carregar
        console.log(this.pokemons); // Veja os dados no console do navegador (F12)
      });
  }}
}

