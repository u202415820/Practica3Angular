import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {PreservationItemResource, PreservationItemsResponse} from './preservation-response';
import {PreservationItemAssembler} from './preservation-item-assembler';
import {PreservationItem} from '../domain/model/preservation-item.entity';

export class PreservationItemsApiEndpoint extends BaseApiEndpoint<PreservationItem, PreservationItemResource, PreservationItemsResponse, PreservationItemAssembler> {

  constructor(http: HttpClient) {
    super(http, environment.serverBaseUrl + environment.preservationItemsEndpointPath, new PreservationItemAssembler());
  }
}
