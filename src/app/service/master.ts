import { Injectable } from '@angular/core';
import { colorEntity } from '../Entity/colorEntity';

@Injectable({
  providedIn: 'root',
})
export class Master {

  constructor() {}

  GetColors(): colorEntity[]{
    return[
      {code:'c1', name: 'red'},
      {code:'c2', name: 'blue'},
      {code:'c3', name: 'green'}
    ]
  }

}
