import { Component, Input } from '@angular/core';
import { Calculation } from '../../model/calculation';

@Component({
  selector: 'app-history-list',
  templateUrl: './history-list.html',
  styleUrl: './history-list.scss',
})
export class HistoryList {
  @Input() history: Calculation[] = [];
}
