import { Component } from '@angular/core';
import { MaterialModule } from "../Material.Module";
import { MatSelect } from "@angular/material/select";

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-input',
  imports: [MaterialModule, MatSelect],
  templateUrl: './input.html',
  styleUrl: './input.scss',
})
export class Input {
  foods: Food[] = [
    {value: 'steak-0', viewValue: 'Steak'},
    {value: 'pizza-1', viewValue: 'Pizza'},
    {value: 'tacos-2', viewValue: 'Tacos'},
  ];
}
