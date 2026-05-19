import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Cellar} from '../domain/model/cellar.entity';
import {CellarResource, CellarsResponse} from './preservation-response';

export class CellarAssembler implements BaseAssembler<Cellar, CellarResource, CellarsResponse> {

  toEntityFromResource(resource: CellarResource): Cellar {
    return new Cellar({
      id: resource.id,
      name: resource.name,
      wineType: resource.wineType,
      capacity: resource.capacity
    });
  }

  toResourceFromEntity(entity: Cellar): CellarResource {
    return {
      id: entity.id,
      name: entity.name,
      wineType: entity.wineType,
      capacity: entity.capacity
    } as CellarResource;
  }

  toEntitiesFromResponse(response: CellarsResponse): Cellar[] {
    return response.cellars.map(resource => this.toEntityFromResource(resource as CellarResource));
  }
}
