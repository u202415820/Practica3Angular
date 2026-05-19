import {Component, inject} from '@angular/core';
import {PreservationStore} from '../../../application/preservation.store';
import {TranslatePipe} from '@ngx-translate/core';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {CellarSummary} from '../../components/cellar-summary/cellar-summary';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-preservation-home',
  imports: [
    TranslatePipe,
    MatGridList,
    MatGridTile,
    CellarSummary,
    MatProgressSpinner
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class PreservationHome {
  protected store = inject(PreservationStore);
}
