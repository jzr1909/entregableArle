export type Servicio = 'camas' | 'cocina' | 'baños';


export interface Refugio {
    id: string; 
    autor: String; 
    texto: String; 
    servicios: Servicio[]; 
    tieneAgua: boolean; 
}