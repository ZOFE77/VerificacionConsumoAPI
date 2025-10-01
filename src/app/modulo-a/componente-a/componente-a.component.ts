import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-componente-a',
  templateUrl: './componente-a.component.html',
  styleUrls: ['./componente-a.component.css']
})
export class ComponenteAComponent implements OnInit {
  titulo = "Componente A del Modulo A";
  datos: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.obtenerDatos();
  }

  obtenerDatos() {
    console.log('Iniciando petición desde Módulo A...');
    console.time('Tiempo de respuesta - Módulo A');
    
    this.apiService.getData().subscribe({
        next: (response) => {
            console.timeEnd('Tiempo de respuesta - Módulo A');
            console.log('Datos recibidos en Módulo A:', response);
            this.datos = response;
        },
        error: (error) => {
            console.error('Error en la petición del Módulo A:', error);
        }
    });
  }
}
