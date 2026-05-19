import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface CellarResource extends BaseResource {
  id: number;
  name: string;
  wineType: string;
  capacity: number;
}

export interface CellarsResponse extends BaseResponse {
  cellars: CellarResource[];
}

export interface PreservationItemResource extends BaseResource {
  id: number;
  cellarId: number;
  wineType: string;
  wineId: number;
  wineName: string;
  quantity: number;
  registeredAt: string;
}

export interface PreservationItemsResponse extends BaseResponse {
  preservationItems: PreservationItemResource[];
}
