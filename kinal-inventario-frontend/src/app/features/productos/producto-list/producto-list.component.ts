import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-producto-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./producto-list.component.html",
  styleUrl: "./producto-list.component.css",
})
export class ProductoListComponent implements OnInit {
  productos: any[] = [];
  cargando = false;
  errorMensaje = "";

  ngOnInit(): void {
    // DATOS DIRECTOS - SIN PETICIÓN HTTP
    this.productos = [
      { id: 1, nombre: 'Resma de papel bond carta', precio: 45.50, stock: 100, stockMinimo: 20, categoria: { nombre: 'Papelería' } },
      { id: 2, nombre: 'Marcador permanente negro', precio: 6.00, stock: 50, stockMinimo: 10, categoria: { nombre: 'Papelería' } },
      { id: 3, nombre: 'Jabón líquido para manos', precio: 18.75, stock: 15, stockMinimo: 5, categoria: { nombre: 'Limpieza' } }
    ];
  }

  eliminar(producto: any): void {
    // No hace nada
  }
}