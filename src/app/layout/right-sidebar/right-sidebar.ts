import { Component } from '@angular/core';
import { SidebarTopMenu } from '../../sidebar/sidebar-top-menu/sidebar-top-menu';
import { SidebarHeader } from '../../sidebar/sidebar-header/sidebar-header';
import { SidebarContent } from '../../sidebar/sidebar-content/sidebar-content';

@Component({
  standalone: true,
  selector: 'app-right-sidebar',
  imports: [SidebarTopMenu, SidebarHeader, SidebarContent],
  templateUrl: './right-sidebar.html',
  styleUrl: './right-sidebar.scss',
})
export class RightSidebar {}
