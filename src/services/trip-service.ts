import { Injectable, signal } from '@angular/core';

export interface Trip {
  id: number;
  name: string;
  description: string;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class TripService {
  private trips = signal<Trip[]>(this.loadTrips());

private loadTrips(): Trip[] {
  const saved = localStorage.getItem('trips');
  return saved ? JSON.parse(saved) : [];
}

private saveTrips() {
  localStorage.setItem('trips', JSON.stringify(this.trips()));
}

  getTrips(): Trip[] {
    return this.trips();
  }

  getTrip(id: Trip['id']): Trip | undefined {
    return this.getTrips().find(trip => trip.id === id);
  }

  addTrip(trip: Trip) {
  this.trips.update(list => [...list, trip]);
  this.saveTrips();
}

removeTrip(id: Trip['id']) {
  this.trips.update(list => list.filter(t => t.id !== id));
  this.saveTrips();
}
}
