import { Routes } from '@angular/router';

import { Leccion1 } from './leccion1/leccion1';
import { Leccion2 } from './leccion2/leccion2';
import { Leccion3 } from './leccion3/leccion3';
import { Leccion4 } from './leccion4/leccion4';
import { Leccion5 } from './leccion5/leccion5';
import { Enlaces} from './enlaces/enlaces';
import { App } from './app';

const routes: Routes = [
  { path: 'leccion1', component: Leccion1 },
  { path: 'leccion2', component: Leccion2 },
  { path: 'leccion3', component: Leccion3 },
  { path: 'leccion4', component: Leccion4 },
  { path: 'leccion5', component: Leccion5 },
  { path: 'enlaces', component: Enlaces },
  { path: '', component: App }
];

export {routes}
