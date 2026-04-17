import { Component, input, output } from '@angular/core';
import { MainTabId } from '../../types/main-tab-id.type';

@Component({
  selector: 'app-main-content-header',
  imports: [],
  templateUrl: './main-content-header.html',
  styleUrl: './main-content-header.scss',
})
export class MainContentHeader {
  activeTabId = input.required<MainTabId | string>();
  tabSelected = output<MainTabId | string>();

  tabs: MainTab[] = [
    { id: 'operativita', label: 'Operatività' },
    { id: 'tecnica', label: 'Tecnica' },
    { id: 'documenti', label: 'Documenti' },
  ];

  onTabClick(tabId: MainTabId | string): void {
    this.tabSelected.emit(tabId as MainTabId);
  }

  isActive(tabId: MainTabId | string): boolean {
    return this.activeTabId() === tabId;
  }
}

type MainTab = {
  id: string;
  label: string;
};
