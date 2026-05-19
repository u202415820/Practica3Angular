import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Cellar} from '../domain/model/cellar.entity';
import {PreservationItem} from '../domain/model/preservation-item.entity';
import {CellarsApiEndpoint} from './cellars-api-endpoint';
import {PreservationItemsApiEndpoint} from './preservation-items-api-endpoint';

@Injectable({ providedIn: 'root' })
export class PreservationApi extends BaseApi {
  private readonly cellarsEndpoint: CellarsApiEndpoint;
  private readonly preservationItemsEndpoint: PreservationItemsApiEndpoint;

  constructor(http: HttpClient) {
    super();
    this.cellarsEndpoint = new CellarsApiEndpoint(http);
    this.preservationItemsEndpoint = new PreservationItemsApiEndpoint(http);
  }

  getCellars(): Observable<Cellar[]> {
    return this.cellarsEndpoint.getAll();
  }

  getPreservationItems(): Observable<PreservationItem[]> {
    return this.preservationItemsEndpoint.getAll();
  }

  createPreservationItem(item: PreservationItem): Observable<PreservationItem> {
    return this.preservationItemsEndpoint.create(item);
  }
}
