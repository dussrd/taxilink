import { Routes } from '@angular/router';
import { GetallClients } from './components/clients/getall-clients/getall-clients';
import { CreateClients } from './components/clients/create-clients/create-clients';
import { UpdateClients } from './components/clients/update-clients/update-clients';
import { CreateCompanies } from './components/companies/create-companies/create-companies';
import { GetallCompanies } from './components/companies/getall-companies/getall-companies';
import { UpdateCompanies } from './components/companies/update-companies/update-companies';
import { CreateDrivers } from './components/drivers/create-drivers/create-drivers';
import { GetallDrivers } from './components/drivers/getall-drivers/getall-drivers';
import { UpdateDrivers } from './components/drivers/update-drivers/update-drivers';
import { CreateFares } from './components/fares/create-fares/create-fares';
import { GetallFares } from './components/fares/getall-fares/getall-fares';
import { UpdateFares } from './components/fares/update-fares/update-fares';
import { CreatePayments } from './components/payments/create-payments/create-payments';
import { GetallPayments } from './components/payments/getall-payments/getall-payments';
import { UpdatePayments } from './components/payments/update-payments/update-payments';
import { CreateRatings } from './components/ratings/create-ratings/create-ratings';
import { GetallRatings } from './components/ratings/getall-ratings/getall-ratings';
import { UpdateRatings } from './components/ratings/update-ratings/update-ratings';
import { CreateSettlementDrivers } from './components/settlement-drivers/create-settlement-drivers/create-settlement-drivers';
import { GetallSettlementDrivers } from './components/settlement-drivers/getall-settlement-drivers/getall-settlement-drivers';
import { UpdateSettlementDrivers } from './components/settlement-drivers/update-settlement-drivers/update-settlement-drivers';
import { CreateSettlements } from './components/settlements/create-settlements/create-settlements';
import { GetallSettlements } from './components/settlements/getall-settlements/getall-settlements';
import { UpdateSettlements } from './components/settlements/update-settlements/update-settlements';
import { CreateShifts } from './components/shifts/create-shifts/create-shifts';
import { GetallShifts } from './components/shifts/getall-shifts/getall-shifts';
import { UpdateShifts } from './components/shifts/update-shifts/update-shifts';
import { CreateTrips } from './components/trips/create-trips/create-trips';
import { GetallTrips } from './components/trips/getall-trips/getall-trips';
import { UpdateTrips } from './components/trips/update-trips/update-trips';
import { CreateVehicles } from './components/vehicles/create-vehicles/create-vehicles';
import { GetallVehicles } from './components/vehicles/getall-vehicles/getall-vehicles';
import { UpdateVehicles } from './components/vehicles/update-vehicles/update-vehicles';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/clients',
        pathMatch: 'full'
    },

    // Clients
    {
        path: 'clients',
        component: GetallClients
    },
    {
        path: 'clients/new',
        component: CreateClients
    },
    {
        path: 'clients/edit/:id',
        component: UpdateClients
    },

    // Companies
    {
        path: 'companies',
        component: GetallCompanies
    },
    {
        path: 'companies/new',
        component: CreateCompanies
    },
    {
        path: 'companies/edit/:id',
        component: UpdateCompanies
    },

    // Drivers
    {
        path: 'drivers',
        component: GetallDrivers
    },
    {
        path: 'drivers/new',
        component: CreateDrivers
    },
    {
        path: 'drivers/edit/:id',
        component: UpdateDrivers
    },

    // Fares
    {
        path: 'fares',
        component: GetallFares
    },
    {
        path: 'fares/new',
        component: CreateFares
    },
    {
        path: 'fares/edit/:id',
        component: UpdateFares
    },

    // Payments
    {
        path: 'payments',
        component: GetallPayments
    },
    {
        path: 'payments/new',
        component: CreatePayments
    },
    {
        path: 'payments/edit/:id',
        component: UpdatePayments
    },

    // Ratings
    {
        path: 'ratings',
        component: GetallRatings
    },
    {
        path: 'ratings/new',
        component: CreateRatings
    },
    {
        path: 'ratings/edit/:id',
        component: UpdateRatings
    },

    // Settlements
    {
        path: 'settlements',
        component: GetallSettlements
    },
    {
        path: 'settlements/new',
        component: CreateSettlements
    },
    {
        path: 'settlements/edit/:id',
        component: UpdateSettlements
    },

    // Settlement Drivers
    {
        path: 'settlement-drivers',
        component: GetallSettlementDrivers
    },
    {
        path: 'settlement-drivers/new',
        component: CreateSettlementDrivers
    },
    {
        path: 'settlement-drivers/edit/:id',
        component: UpdateSettlementDrivers
    },

    // Shifts
    {
        path: 'shifts',
        component: GetallShifts
    },
    {
        path: 'shifts/new',
        component: CreateShifts
    },
    {
        path: 'shifts/edit/:id',
        component: UpdateShifts
    },

    // Trips
    {
        path: 'trips',
        component: GetallTrips
    },
    {
        path: 'trips/new',
        component: CreateTrips
    },
    {
        path: 'trips/edit/:id',
        component: UpdateTrips
    },

    // Vehicles
    {
        path: 'vehicles',
        component: GetallVehicles
    },
    {
        path: 'vehicles/new',
        component: CreateVehicles
    },
    {
        path: 'vehicles/edit/:id',
        component: UpdateVehicles
    }
];
