import { Component } from '@angular/core';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
  CdkDrag,
  CdkDropList,
}  from '@angular/cdk/drag-drop';
@Component({
  selector: 'app-shape-questions',
  template: `<div cdkDropList (cdkDropListDropped)="onDrop($event)">
    <div *ngFor="let shape of shapes" cdkDrag>{{ shape }}</div>
    </div>
  `,
  styles: [`
    div {
      width: 50px;
      height: 50px;
      background-color: lightblue;
      margin: 5px;
      text-align: center;
      line-height: 50px;
      display: flex;
      flex-wrap: wrap;
    }
  `]
})
export class ShapeQuestionsComponent {
  shapes = ['Square', 'Circle', 'Triangle'];

  onDrop(event: any) {
    // Handle drop event here
    console.log(event);
  }
}

