import { Component } from '@angular/core';
import { MainStickyTop } from '../../main/main-sticky-top/main-sticky-top';
import { MainContent } from '../../main/main-content/main-content';
import { MainTabId } from '../../types/main-tab-id.type';

@Component({
  standalone: true,
  selector: 'app-main-column',
  imports: [MainStickyTop, MainContent],
  templateUrl: './main-column.html',
  styleUrl: './main-column.scss',
})
export class MainColumn {
  //TABS
  activeTabId: MainTabId | string = 'operativita';

  setActiveTab(tabId: MainTabId | string) {
    this.activeTabId = tabId;
  }
}
