import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importe os componentes que você precisa
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel} from '@ionic/angular/standalone';

@Component({
  selector: 'app-identificacao',
  templateUrl: './identificacao.page.html',
  styleUrls: ['./identificacao.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,    // Adicione o IonButtons aqui
    IonBackButton,IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonList, IonItem, IonIcon, IonLabel // Adicione o IonBackButton aqui
    
  ],
})
export class IdentificacaoPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}

