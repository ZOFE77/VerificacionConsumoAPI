import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Datos de prueba
  private datosEjemplo = [
    { id: 1, nombre: 'Ejemplo 1', descripcion: 'Descripción 1' },
    { id: 2, nombre: 'Ejemplo 2', descripcion: 'Descripción 2' }
  ];

  constructor(private http: HttpClient) { }

  getData(): Observable<any> {
    // Simulamos una respuesta de API usando datos de prueba
    return of(this.datosEjemplo);
  }

  // Otros métodos para POST, PUT, DELETE si los necesitas
  createData(data: any): Observable<any> {
    return of({ mensaje: 'Datos creados', data });
  }

  updateData(id: number, data: any): Observable<any> {
    return of({ mensaje: 'Datos actualizados', id, data });
  }

  deleteData(id: number): Observable<any> {
    return of({ mensaje: 'Datos eliminados', id });
  }
}