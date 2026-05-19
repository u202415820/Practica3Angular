import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {PreservationStore} from '../../../application/preservation.store';
import {WineryApi} from '../../../../winery/infrastructure/winery-api';
import {Wine} from '../../../../winery/domain/model/wine.entity';
import {PreservationItem} from '../../../domain/model/preservation-item.entity';
import {TranslatePipe} from '@ngx-translate/core';
import {MatFormField, MatLabel, MatError} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';

/**
 * @summary View for creating a new preservation item in a wine cellar.
 * @author Tu Nombre y Apellido
 */
@Component({
  selector: 'app-new-preservation-item',
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatError,
    MatSelect,
    MatOption,
    MatButton,
    MatInput
  ],
  templateUrl: './new-preservation-item.html',
  styleUrl: './new-preservation-item.css',
})
export class NewPreservationItem {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  protected store = inject(PreservationStore);
  private wineryApi = inject(WineryApi);

  protected wineTypes = ['reds', 'whites', 'sparkling', 'rose', 'dessert', 'port'];
  protected wines = signal<Wine[]>([]);

  form = this.fb.group({
    wineType: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    wineId:   new FormControl<number | null>(null, [Validators.required]),
    quantity: new FormControl<number | null>(null, [Validators.required, Validators.min(1)])
  });

  onWineTypeChange(wineType: string) {
    this.form.patchValue({ wineId: null });
    this.wines.set([]);
    this.wineryApi.getWinesByType(wineType).subscribe({
      next: wines => this.wines.set(wines),
      error: () => this.wines.set([])
    });
  }

  submit() {
    if (this.form.invalid) return;

    const wineType = this.form.value.wineType!;
    const cellar = this.store.getCellarByWineType(wineType)();
    if (!cellar) return;

    const available = this.store.getAvailableCapacity(cellar.id, cellar.capacity)();
    if (this.form.value.quantity! > available) {
      this.form.get('quantity')!.setErrors({ quantityExceeded: true });
      return;
    }

    const selectedWine = this.wines().find(w => w.id === this.form.value.wineId);

    const item = new PreservationItem({
      id: 0,
      cellarId: cellar.id,
      wineType: wineType,
      wineId: this.form.value.wineId!,
      wineName: selectedWine?.wine ?? '',
      quantity: this.form.value.quantity!,
      registeredAt: new Date().toISOString()
    });

    this.store.addPreservationItem(item);
    this.router.navigate(['/home']).then();
  }

  cancel() {
    this.router.navigate(['/home']).then();
  }
}
