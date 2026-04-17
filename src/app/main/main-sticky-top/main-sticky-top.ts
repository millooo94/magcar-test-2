import { Component, input, output } from '@angular/core';
import { MainTopMenu } from '../main-top-menu/main-top-menu';
import { MainContentHeader } from '../main-content-header/main-content-header';
import { MainTabId } from '../../types/main-tab-id.type';

@Component({
  standalone: true,
  selector: 'app-main-sticky-top',
  imports: [MainTopMenu, MainContentHeader],
  templateUrl: './main-sticky-top.html',
  styleUrl: './main-sticky-top.scss',
})
export class MainStickyTop {
  activeTabId = input.required<MainTabId | string>();
  tabSelected = output<MainTabId | string>();

  handleTabSelected(tabId: MainTabId | string): void {
    this.tabSelected.emit(tabId);
  }
}
