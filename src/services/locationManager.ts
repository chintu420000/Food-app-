import { useState, useEffect } from 'react';

export interface LocationOption {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  pincode?: string;
  isPopular?: boolean;
}

export const POPULAR_LOCATIONS: LocationOption[] = [
  {
    id: 'metpally',
    name: 'Metpally',
    city: 'Metpally',
    state: 'Telangana',
    country: 'India',
    pincode: '505325',
    isPopular: true,
  },
  {
    id: 'korutla',
    name: 'Korutla',
    city: 'Korutla',
    state: 'Telangana',
    country: 'India',
    pincode: '505326',
    isPopular: true,
  },
  {
    id: 'jagtial',
    name: 'Jagtial',
    city: 'Jagtial',
    state: 'Telangana',
    country: 'India',
    pincode: '505327',
    isPopular: true,
  },
  {
    id: 'karimnagar',
    name: 'Karimnagar',
    city: 'Karimnagar',
    state: 'Telangana',
    country: 'India',
    pincode: '505001',
    isPopular: true,
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    pincode: '500001',
    isPopular: true,
  },
  {
    id: 'nizamabad',
    name: 'Nizamabad',
    city: 'Nizamabad',
    state: 'Telangana',
    country: 'India',
    pincode: '503001',
    isPopular: false,
  },
  {
    id: 'warangal',
    name: 'Warangal',
    city: 'Warangal',
    state: 'Telangana',
    country: 'India',
    pincode: '506002',
    isPopular: false,
  },
];

const LOCATION_STORAGE_KEY = 'foodhub_present_location_v1';

class LocationManager {
  private currentLocation: LocationOption;
  private listeners: Set<() => void> = new Set();

  constructor() {
    const saved = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (saved) {
      try {
        this.currentLocation = JSON.parse(saved);
      } catch (e) {
        this.currentLocation = POPULAR_LOCATIONS[0]; // Metpally, Telangana, India
      }
    } else {
      this.currentLocation = POPULAR_LOCATIONS[0]; // Default: Metpally, Telangana, India
    }
  }

  public getFormattedLocation(): string {
    return `${this.currentLocation.name}, ${this.currentLocation.state}, ${this.currentLocation.country}`;
  }

  public getShortLocation(): string {
    return `${this.currentLocation.name}`;
  }

  public getLocation(): LocationOption {
    return { ...this.currentLocation };
  }

  public setLocation(loc: LocationOption) {
    this.currentLocation = { ...loc };
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(this.currentLocation));
    this.notify();
  }

  public setCustomLocation(name: string, city: string = 'Telangana', state: string = 'Telangana', country: string = 'India') {
    const newLoc: LocationOption = {
      id: 'custom-' + Date.now(),
      name: name.trim(),
      city: city.trim(),
      state: state.trim(),
      country: country.trim(),
    };
    this.setLocation(newLoc);
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }
}

export const locationManager = new LocationManager();
