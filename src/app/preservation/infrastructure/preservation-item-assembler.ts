import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {PreservationItem} from '../domain/model/preservation-item.entity';
import {PreservationItemResource, PreservationItemsResponse} from './preservation-response';

export class PreservationItemAssembler implements BaseAssembler<PreservationItem, PreservationItemResource, PreservationItemsResponse> {

  toEntityFromResource(resource: PreservationItemResource): PreservationItem {
    return new PreservationItem({
      id: resource.id,
      cellarId: resource.cellarId,
      wineType: resource.wineType,
      wineId: resource.wineId,
      wineName: resource.wineName,
      quantity: resource.quantity,
      registeredAt: resource.registeredAt
    });
  }

  toResourceFromEntity(entity: PreservationItem): PreservationItemResource {
    return {
      id: entity.id,
      cellarId: entity.cellarId,
      wineType: entity.wineType,
      wineId: entity.wineId,
      wineName: entity.wineName,
      quantity: entity.quantity,
      registeredAt: entity.registeredAt
    } as PreservationItemResource;
  }

  toEntitiesFromResponse(response: PreservationItemsResponse): PreservationItem[] {
    return response.preservationItems.map(resource => this.toEntityFromResource(resource as PreservationItemResource));
  }
}
