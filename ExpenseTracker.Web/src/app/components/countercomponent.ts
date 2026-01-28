import { Component, signal } from '@angular/core';

@Component({
  selector: 'counter',
  template: `
    <div class="flex flex-col items-center gap-4 p-6 bg-blue-50 rounded-lg shadow-md">
      <h2 class="text-3xl font-bold text-gray-800">Count: {{ count() }}</h2>
      <div class="flex gap-3">
        <button 
          (click)="increment()" 
          class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
          +
        </button>
        <button 
          (click)="decrement()" 
          class="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
          -
        </button>
      </div>
    </div>
  `,
})
export class CounterComponent {
  count = signal(0);

  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    this.count.update((value) => value - 1);
  }
}
