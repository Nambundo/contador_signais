import { CommonModule } from '@angular/common';
import { Component, computed, effect, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  icon: string;
}

@Component({
  selector: 'app-cart-counter',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './cart-counter.component.html',
  styleUrl: './cart-counter.component.css'
})
export class CartCounterComponent {
  totalChange = output<number>();
  loading = signal(false);
  showNotification = signal(true);

  items = signal<CartItem[]>([
    { id: 1, name: 'Headphone Bluetooth', price: 199.9, quantity: 1, icon: 'headphones' },
    { id: 2, name: 'Caneca Minimalista', price: 39.9, quantity: 2, icon: 'coffee' },
    { id: 3, name: 'Vaso Decorativo', price: 29.9, quantity: 1, icon: 'local_florist' }
  ]);

  total = computed(() =>
    this.items().reduce((acc, item) => acc + item.price * item.quantity, 0)
  );

  totalItems = computed(() =>
    this.items().reduce((acc, item) => acc + item.quantity, 0)
  );

  constructor() {
    effect(() => {
      this.totalChange.emit(this.total());
      this.showNotification.set(true);
    }, { allowSignalWrites: true });
  }

  addItem(id: number): void {
    this.loading.set(true);

    setTimeout(() => {
      this.items.update(items =>
        items.map(item =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );

      this.loading.set(false);
    }, 300);
  }

  removeItem(id: number): void {
    this.loading.set(true);

    setTimeout(() => {
      this.items.update(items =>
        items
          .map(item =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter(item => item.quantity > 0)
      );

      this.loading.set(false);
    }, 300);
  }

  closeNotification(): void {
    this.showNotification.set(false);
  }

  formatCurrency(value: number): string {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }
}
