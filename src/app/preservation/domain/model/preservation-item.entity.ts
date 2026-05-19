import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class PreservationItem implements BaseEntity {
  private _id: number;
  private _cellarId: number;
  private _wineType: string;
  private _wineId: number;
  private _wineName: string;
  private _quantity: number;
  private _registeredAt: string;

  constructor(props: {
    id: number;
    cellarId: number;
    wineType: string;
    wineId: number;
    wineName: string;
    quantity: number;
    registeredAt: string;
  }) {
    this._id = props.id;
    this._cellarId = props.cellarId;
    this._wineType = props.wineType;
    this._wineId = props.wineId;
    this._wineName = props.wineName;
    this._quantity = props.quantity;
    this._registeredAt = props.registeredAt;
  }

  get id(): number { return this._id; }
  set id(value: number) { this._id = value; }

  get cellarId(): number { return this._cellarId; }
  set cellarId(value: number) { this._cellarId = value; }

  get wineType(): string { return this._wineType; }
  set wineType(value: string) { this._wineType = value; }

  get wineId(): number { return this._wineId; }
  set wineId(value: number) { this._wineId = value; }

  get wineName(): string { return this._wineName; }
  set wineName(value: string) { this._wineName = value; }

  get quantity(): number { return this._quantity; }
  set quantity(value: number) { this._quantity = value; }

  get registeredAt(): string { return this._registeredAt; }
  set registeredAt(value: string) { this._registeredAt = value; }
}
