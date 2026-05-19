import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class Wine implements BaseEntity {
  private _id: number;
  private _winery: string;
  private _wine: string;

  constructor(props: { id: number; winery: string; wine: string }) {
    this._id = props.id;
    this._winery = props.winery;
    this._wine = props.wine;
  }

  get id(): number { return this._id; }
  set id(value: number) { this._id = value; }

  get winery(): string { return this._winery; }
  set winery(value: string) { this._winery = value; }

  get wine(): string { return this._wine; }
  set wine(value: string) { this._wine = value; }
}
