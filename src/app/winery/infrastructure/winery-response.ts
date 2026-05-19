import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface WineResource extends BaseResource {
  id: number;
  winery: string;
  wine: string;
}

export interface WinesResponse extends BaseResponse {
  wines: WineResource[];
}
