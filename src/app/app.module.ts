import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { CatalogoComponent } from './catalogo/catalogo.component';
import { ProductoService } from './Services/producto.service';

@NgModule({
  imports: [BrowserModule, CommonModule, RouterModule.forRoot(routes), CatalogoComponent],
  providers: [ProductoService],
  bootstrap: [CatalogoComponent]
})
export class AppModule {}
