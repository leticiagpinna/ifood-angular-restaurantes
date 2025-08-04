import { bootstrapApplication } from '@angular/platform-browser';
import { LanchesComponent } from './app/lanches/lanches.component';

bootstrapApplication(LanchesComponent)
  .catch((err) => console.error(err));

