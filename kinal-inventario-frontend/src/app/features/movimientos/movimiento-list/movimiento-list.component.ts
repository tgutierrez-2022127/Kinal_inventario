import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-movimiento-list",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./movimiento-list.component.html",
  styleUrl: "./movimiento-list.component.css",
})
export class MovimientoListComponent implements OnInit {
  movimientos: any[] = [];
  cargando = false;
  errorMensaje = "";

  ngOnInit(): void {
    // DATOS DIRECTOS - SIN PETICIÓN HTTP
    this.movimientos = [
      { id: 1, tipo: 'ENTRADA', cantidad: 100, motivo: 'Compra inicial', fecha: new Date(), producto: { nombre: 'Resma de papel bond carta' } },
      { id: 2, tipo: 'ENTRADA', cantidad: 50, motivo: 'Compra inicial', fecha: new Date(), producto: { nombre: 'Marcador permanente negro' } }
    ];
  }
}