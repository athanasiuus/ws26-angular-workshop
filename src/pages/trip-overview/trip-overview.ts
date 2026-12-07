import { Component } from '@angular/core';
import { TripList } from '../../components/trip-list/trip-list';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'page-trip-overview',
    templateUrl: './trip-overview.html',
    styleUrl: './trip-overview.css',
    imports: [TripList, RouterLink],
})
export class TripOverviewPage { }
