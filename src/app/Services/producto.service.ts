import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Audífonos Bluetooth', precio: 350, descripcion: 'Audífonos inalámbricos con micrófono y cancelación de ruido.', imagen: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-4-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=WnVKRVRUTFVsYThXaWkydWViL1Q3YmRudmFtWnZKZ0szeGF4cDZsczlhOWU5bTRrM1hZbmw5eCtiRXdXMENIbGg5cFlXTXBPaHRzU3RjRTMyRlg3eTd0UkdMSDBFQ1ZUdTNVa3daQmFjd1hvRUpUejJXeHlMOSsrLy9ZbWFSbmo' },
    { id: 2, nombre: 'Funda de Silicón', precio: 120, descripcion: 'Funda protectora de silicón para smartphone.', imagen: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MPT63?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=NDhuaUhwQUg5SjF2ZUk2eWMvNVRZUWtuVHYzMERCZURia3c5SzJFOTlPaDk5cHI0Sk9QQ3N4N3RrQWt2VUEwNXZRNTl5ckY3VlVwNy9CNUI1Y3E5OHc' },
    { id: 3, nombre: 'Mica de Vidrio', precio: 80, descripcion: 'Protector de pantalla de vidrio templado.', imagen: 'https://static.wixstatic.com/media/64d862_5d9beee6d9ce4660a207bf00478d5609~mv2.png/v1/fill/w_456,h_456,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/64d862_5d9beee6d9ce4660a207bf00478d5609~mv2.png' },
    { id: 4, nombre: 'Cargador Rápido', precio: 250, descripcion: 'Cargador USB tipo C de carga rápida.', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcMZ5B47vVOgHMNUtQrE-iCTT-y1Thvwod7Q&s' },
    { id: 5, nombre: 'Soporte para Auto', precio: 180, descripcion: 'Soporte magnético para celular en auto.', imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ANBmoBMtLuLj3h3mtXCFhFn-0OP2a1QKJg&s' }
  ];

  constructor() {}

  getProductos(): Producto[] {
    return this.productos;
  }
}