export interface UserProfile {
  name: string;
  phone: string;
  email?: string;
  isLoggedIn: boolean;
  avatarUrl?: string;
}

const LOCAL_STORAGE_KEY = 'zomato_swiggy_user_session';

class AuthManager {
  private user: UserProfile | null = null;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        this.user = JSON.parse(saved);
      }
    } catch {
      this.user = null;
    }
  }

  private saveToStorage() {
    if (this.user) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(this.user));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getUser(): UserProfile | null {
    return this.user;
  }

  public isLoggedIn(): boolean {
    return !!(this.user && this.user.isLoggedIn);
  }

  public login(name: string, phone: string): UserProfile {
    const formattedPhone = phone.startsWith('+91') ? phone : `+91 ${phone.replace(/\D/g, '')}`;
    const newUser: UserProfile = {
      name: name.trim() || 'Foodie Customer',
      phone: formattedPhone,
      isLoggedIn: true,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name || 'Foodie')}`,
    };
    this.user = newUser;
    this.saveToStorage();
    return newUser;
  }

  public logout() {
    this.user = null;
    this.saveToStorage();
  }
}

export const authManager = new AuthManager();
