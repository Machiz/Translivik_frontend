import { Servicio } from './../models/servicio';
import { Injectable, signal } from "@angular/core";
@Injectable({
  providedIn: 'root'
})

export class ServicioSerivce{
  private _servicios = signal<Servicio[]>([]);
  servicios = this._servicios.asReadonly();

  add(servicio: Servicio): void{
    const updated = [...this._servicios(), servicio];
    this._servicios.set(updated);

  }

  filter(criteria: {type?:string;category?:string}):Servicio[]{
    return this._servicios().filter(t=> (!criteria.type|| t.type ===criteria.type)&& (!criteria.category|| t.category.toLowerCase()))
  }

  private saveToLocalStorage(data: Servicio[]):void{
    localStorage.setItem('budget-servicios', JSON.stringify(data));
  }

  private loadFromLocalStorage(): Servicio[]{
    const data = localStorage.getItem('budget-servicios');
    return data? JSON.parse(data): [];
  }
}
