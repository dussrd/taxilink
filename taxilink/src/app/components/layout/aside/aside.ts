import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrl: './aside.css',
})
export class Aside {
  items: MenuItem[] | undefined;
  ngOnInit() {
    this.items = [
      {
        label: 'Clientes',
        icon: 'pi pi-fw pi-users',
        routerLink: '/clients',
      },
      {
        label: 'Empresas',
        icon: 'pi pi-fw pi-qrcode',
        routerLink: '/companies',
      },
      {
        label: 'Conductores',
        icon: 'pi pi-fw pi-shopping-bag',
        routerLink: '/drivers',
      },
      {
        label: 'Liquidaciones',
        icon: 'pi pi-fw pi-shopping-cart',
        routerLink: '/settlements',
      },
      {
        label: 'Vehículos',
        icon: 'pi pi-fw pi-users',
        routerLink: '/vehicles',
      },
      {
        label: 'Tarifas',
        icon: 'pi pi-fw pi-qrcode',
        routerLink: '/fares',
      },
      {
        label: 'Pagos',
        icon: 'pi pi-fw pi-shopping-bag',
        routerLink: '/payments',
      },
      {
        label: 'Calificaciones',
        icon: 'pi pi-fw pi-shopping-cart',
        routerLink: '/ratings',
      },
      {
        label: 'Liquidaciones conductores',
        icon: 'pi pi-fw pi-users',
        routerLink: '/settlement-drivers',
      },
      {
        label: 'Turnos',
        icon: 'pi pi-fw pi-qrcode',
        routerLink: '/shifts',
      },
      {
        label: 'Trips',
        icon: 'pi pi-fw pi-qrcode',
        routerLink: '/trips',
      },
    ];
  }
}