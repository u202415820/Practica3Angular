import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {Wine} from '../domain/model/wine.entity';
import {WineAssembler} from './wine-assembler';
import {WineResource} from './winery-response';
import {environment} from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WineryApi {
  private readonly assembler = new WineAssembler();

  constructor(private http: HttpClient) {}

  getWinesByType(wineType: string): Observable<Wine[]> {
    return this.http.get<WineResource[]>(`${environment.wineryApiBaseUrl}/${wineType}`).pipe(
      map(resources => resources.map(r => this.assembler.toEntityFromResource(r)))
    );
  }
}
