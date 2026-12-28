import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculation } from '../model/calculation';
import { HistoryList } from './history-list/history-list';

@Component({
  selector: 'app-root',
  imports: [FormsModule, HistoryList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  num1 = '';
  operator = '';
  num2 = '';
  error = '';
  history: Calculation[] = [];
  private nextId = 1;

  calculate() {
    this.error = '';
    const a = Number(this.num1);
    const b = Number(this.num2);
    const op = this.operator.trim();

    if (this.num1.trim() === '' || this.num2.trim() === '' || isNaN(a) || isNaN(b)) {
      this.error = 'กรุณากรอกตัวเลขให้ถูกต้องทั้ง 2 ช่อง';
      return;
    }

    let result: number;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.error = 'หารด้วย 0 ไม่ได้';
          return;
        }
        result = a / b;
        break;
      default:
        this.error = 'Operator ต้องเป็น + - * หรือ / เท่านั้น';
        return;
    }


    result = Number(result.toPrecision(12));

   
    this.history = [
      ...this.history,
      { id: this.nextId++, num1: a, operator: op, num2: b, result },
    ];
  }
}
