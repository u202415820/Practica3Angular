import {Component, inject, input} from '@angular/core';
import {Cellar} from '../../../domain/model/cellar.entity';
import {PreservationStore} from '../../../application/preservation.store';
import {TranslatePipe} from '@ngx-translate/core';
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-cellar-summary',
  imports: [
    TranslatePipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardFooter
  ],
  templateUrl: './cellar-summary.html',
  styleUrl: './cellar-summary.css',
})
export class CellarSummary {
  cellar = input.required<Cellar>();

  protected store = inject(PreservationStore);
}
