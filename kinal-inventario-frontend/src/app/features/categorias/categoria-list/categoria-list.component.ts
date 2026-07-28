import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-categoria-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./categoria-list.component.html",
  styleUrl: "./categoria-list.component.css",
})
export class CategoriaListComponent implements OnInit {
  categorias: any[] = [];
  cargando = false;
  errorMensaje = "";

  ngOnInit(): void {
    // DATOS DIRECTOS - SIN PETICIÓN HTTP
    this.categorias = [
      { id: 1, nombre: 'Papelería', descripcion: 'Insumos de oficina y aula', _count: { productos: 6 } },
      { id: 2, nombre: 'Limpieza', descripcion: 'Insumos de limpieza de la bodega', _count: { productos: 3 } }
    ];
  }

  eliminar(categoria: any): void {
    // No hace nada - solo para que no dé error
  }
}