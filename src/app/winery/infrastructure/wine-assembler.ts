import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Wine} from '../domain/model/wine.entity';
import {WineResource, WinesResponse} from './winery-response';

export class WineAssembler implements BaseAssembler<Wine, WineResource, WinesResponse> {

  toEntityFromResource(resource: WineResource): Wine {
    return new Wine({
      id: resource.id,
      winery: resource.winery,
      wine: resource.wine
    });
  }

  toResourceFromEntity(entity: Wine): WineResource {
    return {
      id: entity.id,
      winery: entity.winery,
      wine: entity.wine
    } as WineResource;
  }

  toEntitiesFromResponse(response: WinesResponse): Wine[] {
    return response.wines.map(resource => this.toEntityFromResource(resource as WineResource));
  }
}
