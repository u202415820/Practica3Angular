import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class Cellar implements BaseEntity {
  private _id: number;
  private _name: string;
  private _wineType: string;
  private _capacity: number;

  constructor(props: { id: number; name: string; wineType: string; capacity: number }) {
    this._id = props.id;
    this._name = props.name;
    this._wineType = props.wineType;
    this._capacity = props.capacity;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get wineType(): string {
    return this._wineType;
  }

  set wineType(value: string) {
    this._wineType = value;
  }

  get capacity(): number {
    return this._capacity;
  }

  set capacity(value: number) {
    this._capacity = value;
  }
}
