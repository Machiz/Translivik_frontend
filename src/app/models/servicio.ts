export interface Servicio{
    id: number;
    type: 'City'|'Traslado'|'Salida'|'LLegada'|'Excursion';
    disposicion: boolean;
    empresa: string;
    category: string;
    descripcion?:string;
    date: string;
    n_pasajeros: number;
    vehiculo: string;
}