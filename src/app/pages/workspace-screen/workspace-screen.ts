import { Component } from '@angular/core';
import { MainColumn } from '../../layout/main-column/main-column';
import { RightSidebar } from '../../layout/right-sidebar/right-sidebar';

@Component({
  standalone: true,
  selector: 'app-workspace-screen',
  imports: [MainColumn, RightSidebar],
  templateUrl: './workspace-screen.html',
  styleUrl: './workspace-screen.scss',
})
export class WorkspaceScreen {}
