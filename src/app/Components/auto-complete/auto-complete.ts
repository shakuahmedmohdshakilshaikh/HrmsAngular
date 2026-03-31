import { Component } from '@angular/core';
import { MaterialModule } from "../../Material.Module";
import { NgForOf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";
import { Master } from '../../service/master';
import { colorEntity } from '../../Entity/colorEntity';

@Component({
  selector: 'app-auto-complete',
  imports: [MaterialModule],
  templateUrl: './auto-complete.html',
  styleUrl: './auto-complete.scss',
})
export class AutoComplete {

  colorlist!: colorEntity[];

constructor( private service: Master){}

   colorarry = ['red', 'blue', 'green'];
}
