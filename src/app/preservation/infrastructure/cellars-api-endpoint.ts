import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {CellarResource, CellarsResponse} from './preservation-response';
import {CellarAssembler} from './cellar-assembler';
import {Cellar} from '../domain/model/cellar.entity';

export class CellarsApiEndpoint extends BaseApiEndpoint<Cellar, CellarResource, CellarsResponse, CellarAssembler> {

  constructor(http: HttpClient) {
    super(http, environment.serverBaseUrl + environment.cellarsEndpointPath, new CellarAssembler());
  }
}
