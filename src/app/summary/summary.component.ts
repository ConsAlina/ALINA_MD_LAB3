import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../service/service.service';

@Component({
  selector: 'summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class Summary {
  constructor(public taskService: TaskService) {}
}