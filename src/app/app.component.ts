import { Component } from '@angular/core';
import { CartCounterComponent } from './cart-counter/cart-counter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CartCounterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  onTotalChange(total: number): void {
    console.log('Novo total emitido pelo output():', total);
  }
}
