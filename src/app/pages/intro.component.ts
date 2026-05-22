import { Component } from '@angular/core';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.css'],
  standalone  : false // Este componente no es standalone, se usa en el routing
})
export class IntroComponent {}
