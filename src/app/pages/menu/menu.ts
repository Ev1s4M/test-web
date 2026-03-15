import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface MenuItem {
  name: string;
  value: number;
  selected: boolean;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  types: string[] = ['Тип 1', 'Тип 2'];

  currentType: string = 'Тип 1';

  menu: Record<string, MenuItem[]> = {
    'Тип 1': [
      { name: 'item 1.1', value: 50, selected: false },
      { name: 'item 1.2', value: 300, selected: false },
      { name: 'item 1.3', value: 10, selected: false },
      { name: 'item 1.4', value: 12, selected: false },
    ],
    'Тип 2': [
      { name: 'item 2.1', value: 15, selected: false },
      { name: 'item 2.2', value: 25, selected: false },
      { name: 'item 2.3', value: 35, selected: false },
      { name: 'item 2.4', value: 45, selected: false },
    ],
  };

  get currentMenu(): MenuItem[] {
    return this.menu[this.currentType];
  }

  get selectedItem(): MenuItem[] {
    return this.currentMenu.filter((item) => item.selected);
  }

  get count(): number {
    return this.selectedItem.length;
  }

  get total(): number {
    return this.selectedItem.reduce((sum, item) => sum + item.value, 0);
  }

  selectType(type: string): void {
    this.currentType = type;
  }
}
