import {computed, Injectable, Signal, signal} from '@angular/core';
import {Cellar} from '../domain/model/cellar.entity';
import {PreservationItem} from '../domain/model/preservation-item.entity';
import {PreservationApi} from '../infrastructure/preservation-api';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {retry} from 'rxjs';

@Injectable({providedIn: 'root'})
export class PreservationStore {
  private readonly cellarsSignal = signal<Cellar[]>([]);
  private readonly preservationItemsSignal = signal<PreservationItem[]>([]);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly cellars = this.cellarsSignal.asReadonly();
  readonly preservationItems = this.preservationItemsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  getItemsByCellarId(cellarId: number): Signal<PreservationItem[]> {
    return computed(() => this.preservationItems().filter(item => item.cellarId === cellarId));
  }

  getTotalBottlesByCellarId(cellarId: number): Signal<number> {
    return computed(() => this.getItemsByCellarId(cellarId)().reduce((sum, item) => sum + item.quantity, 0));
  }

  getAvailableCapacity(cellarId: number, capacity: number): Signal<number> {
    return computed(() => capacity - this.getTotalBottlesByCellarId(cellarId)());
  }

  getCellarByWineType(wineType: string): Signal<Cellar | undefined> {
    return computed(() => this.cellars().find(c => c.wineType === wineType));
  }

  constructor(private preservationApi: PreservationApi) {
    this.loadCellars();
    this.loadPreservationItems();
  }

  private loadCellars() {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.preservationApi.getCellars().pipe(takeUntilDestroyed()).subscribe({
      next: cellars => {
        this.cellarsSignal.set(cellars);
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
      },
      error: error => {
        this.errorSignal.set(this.formatError(error, 'Failed to load cellars'));
        this.loadingSignal.set(false);
      }
    });
  }

  private loadPreservationItems() {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.preservationApi.getPreservationItems().pipe(takeUntilDestroyed()).subscribe({
      next: items => {
        this.preservationItemsSignal.set(items);
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
      },
      error: error => {
        this.errorSignal.set(this.formatError(error, 'Failed to load preservation items'));
        this.loadingSignal.set(false);
      }
    });
  }

  addPreservationItem(item: PreservationItem): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.preservationApi.createPreservationItem(item).pipe(retry(2)).subscribe({
      next: createdItem => {
        this.preservationItemsSignal.update(items => [...items, createdItem]);
        this.loadingSignal.set(false);
      },
      error: error => {
        this.errorSignal.set(this.formatError(error, 'Failed to create preservation item'));
        this.loadingSignal.set(false);
      }
    });
  }

  private formatError(error: any, fallback: string): string {
    if (error instanceof Error) {
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    }
    return fallback;
  }
}
