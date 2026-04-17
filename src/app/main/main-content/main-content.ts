import { Component, input } from '@angular/core';
import { MainTabId } from '../../types/main-tab-id.type';
import { OperativitaPanel } from '../operativita-panel/operativita-panel';
import { TecnicaPanel } from '../tecnica-panel/tecnica-panel';
import { DocumentiPanel } from '../documenti-panel/documenti-panel';

@Component({
  standalone: true,
  selector: 'app-main-content',
  imports: [OperativitaPanel, TecnicaPanel, DocumentiPanel],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {
  activeTabId = input.required<MainTabId | string>();
}
