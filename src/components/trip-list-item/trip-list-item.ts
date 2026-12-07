import { Component, computed, inject, input, output, signal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Trip, TripService } from '../../services/trip-service';

@Component({
    selector: 'app-trip-list-item',
    templateUrl: './trip-list-item.html',
    styleUrl: './trip-list-item.css',
    imports: [RouterLink, DatePipe],
})
export class TripListItem {
    trip = input.required<Trip>();
    private tripService = inject(TripService);
    
    deleteTrip(): void {
     this.tripService.removeTrip(this.trip().id);
    }
    onShowDate = output();
    isTripInPast: Signal<boolean> = computed(() => this.trip().date < new Date().toISOString())

    getTripLink(): string {
        return `/trip-detail/${this.trip().id}`;
    }

    showDate(trip: Trip): void {
        alert(trip.date);
        this.onShowDate.emit();
    }
}
