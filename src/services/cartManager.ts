import { CartItem, MenuItem, Hotel } from '../types';

const CART_STORAGE_KEY = 'hotel_app_cart_v1';

export class CartManager {
  private cartItems: CartItem[] = [];
  private listeners: (() => void)[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    if (typeof window === 'undefined') return;
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      if (data) {
        this.cartItems = JSON.parse(data);
      }
    } catch (err) {
      console.error('Failed loading cart from storage', err);
    }
  }

  private saveToStorage() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cartItems));
    } catch (err) {
      console.error('Failed saving cart to storage', err);
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.saveToStorage();
    this.listeners.forEach(l => l());
  }

  public getItems(): CartItem[] {
    return [...this.cartItems];
  }

  public getItemQuantity(itemId: string): number {
    const found = this.cartItems.find(i => i.item.id === itemId);
    return found ? found.quantity : 0;
  }

  public getTotalItemsCount(): number {
    return this.cartItems.reduce((sum, i) => sum + i.quantity, 0);
  }

  public getTotalPrice(): number {
    return this.cartItems.reduce((sum, i) => sum + (i.item.price * i.quantity), 0);
  }

  public addItem(item: MenuItem, hotel: Hotel, quantity: number = 1) {
    const existingIndex = this.cartItems.findIndex(i => i.item.id === item.id);
    if (existingIndex > -1) {
      this.cartItems[existingIndex].quantity += quantity;
    } else {
      this.cartItems.push({
        item,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelImage: hotel.image,
        quantity
      });
    }
    this.notify();
  }

  public updateQuantity(itemId: string, delta: number) {
    const existingIndex = this.cartItems.findIndex(i => i.item.id === itemId);
    if (existingIndex > -1) {
      const newQty = this.cartItems[existingIndex].quantity + delta;
      if (newQty <= 0) {
        this.cartItems.splice(existingIndex, 1);
      } else {
        this.cartItems[existingIndex].quantity = newQty;
      }
      this.notify();
    }
  }

  public removeItem(itemId: string) {
    this.cartItems = this.cartItems.filter(i => i.item.id !== itemId);
    this.notify();
  }

  public clearCart() {
    this.cartItems = [];
    this.notify();
  }
}

export const cartManager = new CartManager();
