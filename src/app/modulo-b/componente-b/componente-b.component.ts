import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-componente-b',
  templateUrl: './componente-b.component.html',
  styleUrls: ['./componente-b.component.css']
})
export class ComponenteBComponent implements OnInit {
  titulo = "Componente B del Modulo B";
  datos: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.obtenerDatos();
  }

  obtenerDatos() {
    console.log('Iniciando petición desde Módulo B...');
    console.time('Tiempo de respuesta - Módulo B');
    
    this.apiService.getData().subscribe({
        next: (response) => {
            console.timeEnd('Tiempo de respuesta - Módulo B');
            console.log('Datos recibidos en Módulo B:', response);
            this.datos = response;
        },
        error: (error) => {
            console.error('Error en la petición del Módulo B:', error);
        }
    });
  }
}
