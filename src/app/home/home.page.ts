import { Component } from '@angular/core';
// Importe o RouterModule
import { RouterModule } from '@angular/router';
// Importe os componentes do Ionic
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    RouterModule, // <-- ADICIONE ESTA LINHA!
  ],
})
export class HomePage {
  constructor() {}
}


