import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterModule } from '@angular/router';

import { MaterialModule } from './Material.Module';
import { Menubar } from './Components/menubar/menubar';
import { Input } from "./input/input";
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MaterialModule, RouterLinkWithHref, Menubar, Input,MatSidenavModule,MatListModule,MatToolbarModule,MatIconModule, MatButtonModule,MatExpansionModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('HrmsUi');
}
