export type UserRole = 'USER' | 'RIDER' | 'ADMIN';

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  createdAt: number;
}

export interface RiderUser {
  id: string;
  name: string;
  phone: string;
  vehicleNumber: string;
  vehicleModel: string;
  aadhaarNumber: string;
  panNumber: string;
  idDocumentName?: string;
  isVerified: boolean;
  isOnline: boolean;
  totalDeliveries: number;
  rating: number;
  createdAt: number;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  name: string;
}

const CUSTOMERS_KEY = 'foodhub_customers_db_v1';
const RIDERS_KEY = 'foodhub_riders_db_v1';
const CURRENT_PORTAL_KEY = 'foodhub_active_portal_v1';
const CURRENT_CUSTOMER_KEY = 'foodhub_current_customer_v1';
const CURRENT_RIDER_KEY = 'foodhub_current_rider_v1';
const CURRENT_ADMIN_KEY = 'foodhub_current_admin_v1';

class MultiAuthManager {
  private customers: CustomerUser[] = [];
  private riders: RiderUser[] = [];
  private activePortal: UserRole = 'USER';

  private currentCustomer: CustomerUser | null = null;
  private currentRider: RiderUser | null = null;
  private currentAdmin: AdminUser | null = null;

  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadData();
  }

  private loadData() {
    if (typeof window === 'undefined') return;

    try {
      // 1. Load Customers
      const savedCust = localStorage.getItem(CUSTOMERS_KEY);
      if (savedCust) {
        this.customers = JSON.parse(savedCust);
      } else {
        // Seed initial default customer
        this.customers = [
          {
            id: 'cust-1',
            name: 'Anil Sharma',
            phone: '9876543210',
            email: 'anil@example.com',
            address: 'House #42, Main Road, Korutla',
            createdAt: Date.now() - 86400000 * 5,
          },
        ];
        this.saveCustomers();
      }

      // 2. Load Riders (Default 3 riders as required)
      const savedRiders = localStorage.getItem(RIDERS_KEY);
      if (savedRiders) {
        this.riders = JSON.parse(savedRiders);
      } else {
        this.riders = [
          {
            id: 'rider-vk',
            name: 'Vijay Kumar',
            phone: '6309556331',
            vehicleNumber: 'TS 09 VK 1001',
            vehicleModel: 'Hero Splendor Plus',
            aadhaarNumber: '8942 1029 3841',
            panNumber: 'ABCDE1234F',
            idDocumentName: 'Aadhaar_Vijay_Kumar.pdf',
            isVerified: true,
            isOnline: true,
            totalDeliveries: 124,
            rating: 4.9,
            createdAt: Date.now() - 86400000 * 30,
          },
          {
            id: 'rider-sk',
            name: 'Sanjay Kumar',
            phone: '8555923105',
            vehicleNumber: 'TS 09 SK 2002',
            vehicleModel: 'Honda Shine',
            aadhaarNumber: '7821 9912 4051',
            panNumber: 'FGHIJ5678K',
            idDocumentName: 'PAN_Sanjay_Kumar.pdf',
            isVerified: true,
            isOnline: true,
            totalDeliveries: 98,
            rating: 4.8,
            createdAt: Date.now() - 86400000 * 20,
          },
          {
            id: 'rider-rt',
            name: 'Ravi Teja',
            phone: '9493942726',
            vehicleNumber: 'TS 09 RT 3003',
            vehicleModel: 'TVS Apache RTR 160',
            aadhaarNumber: '5610 3341 8920',
            panNumber: 'LMNOP9012Q',
            idDocumentName: 'Aadhaar_Ravi_Teja.pdf',
            isVerified: true,
            isOnline: true,
            totalDeliveries: 156,
            rating: 5.0,
            createdAt: Date.now() - 86400000 * 45,
          },
        ];
        this.saveRiders();
      }

      // 3. Load Active Portal
      const savedPortal = localStorage.getItem(CURRENT_PORTAL_KEY) as UserRole | null;
      if (savedPortal) {
        this.activePortal = savedPortal;
      }

      // 4. Load Current Customer
      const savedCurrCust = localStorage.getItem(CURRENT_CUSTOMER_KEY);
      if (savedCurrCust) {
        this.currentCustomer = JSON.parse(savedCurrCust);
      } else {
        // default customer session
        this.currentCustomer = this.customers[0] || null;
      }

      // 5. Load Current Rider
      const savedCurrRider = localStorage.getItem(CURRENT_RIDER_KEY);
      if (savedCurrRider) {
        this.currentRider = JSON.parse(savedCurrRider);
      } else {
        // default to Vijay Kumar for instant rider preview
        this.currentRider = this.riders[0] || null;
      }

      // 6. Load Current Admin
      const savedCurrAdmin = localStorage.getItem(CURRENT_ADMIN_KEY);
      if (savedCurrAdmin) {
        this.currentAdmin = JSON.parse(savedCurrAdmin);
      }
    } catch (e) {
      console.error('Error loading multiAuthManager data', e);
    }
  }

  private saveCustomers() {
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(this.customers));
  }

  private saveRiders() {
    localStorage.setItem(RIDERS_KEY, JSON.stringify(this.riders));
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  // Active Portal Switching
  public getActivePortal(): UserRole {
    return this.activePortal;
  }

  public setActivePortal(portal: UserRole) {
    this.activePortal = portal;
    localStorage.setItem(CURRENT_PORTAL_KEY, portal);
    this.notify();
  }

  // --- CUSTOMER METHODS ---
  public getCustomers(): CustomerUser[] {
    return this.customers;
  }

  public getCurrentCustomer(): CustomerUser | null {
    return this.currentCustomer;
  }

  public registerCustomer(name: string, phone: string, email: string, address: string): CustomerUser {
    const existing = this.customers.find((c) => c.phone.replace(/\D/g, '') === phone.replace(/\D/g, ''));
    if (existing) {
      this.currentCustomer = existing;
      localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(existing));
      this.notify();
      return existing;
    }

    const newCust: CustomerUser = {
      id: 'cust-' + Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      createdAt: Date.now(),
    };

    this.customers.unshift(newCust);
    this.saveCustomers();

    this.currentCustomer = newCust;
    localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(newCust));
    this.notify();
    return newCust;
  }

  public loginCustomer(phone: string): CustomerUser | null {
    const found = this.customers.find((c) => c.phone.replace(/\D/g, '') === phone.replace(/\D/g, ''));
    if (found) {
      this.currentCustomer = found;
      localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(found));
      this.notify();
      return found;
    }
    // Auto-create if not found for easy testing
    return this.registerCustomer('Valued Customer', phone, `${phone}@foodhub.com`, 'Korutla Main Town');
  }

  public logoutCustomer() {
    this.currentCustomer = null;
    localStorage.removeItem(CURRENT_CUSTOMER_KEY);
    this.notify();
  }

  public updateCustomerProfile(id: string, updates: Partial<CustomerUser>): CustomerUser | null {
    const cust = this.customers.find((c) => c.id === id);
    if (!cust) return null;

    if (updates.name !== undefined) cust.name = updates.name.trim();
    if (updates.phone !== undefined) cust.phone = updates.phone.trim();
    if (updates.email !== undefined) cust.email = updates.email.trim();
    if (updates.address !== undefined) cust.address = updates.address.trim();

    this.saveCustomers();

    if (this.currentCustomer && this.currentCustomer.id === id) {
      this.currentCustomer = { ...cust };
      localStorage.setItem(CURRENT_CUSTOMER_KEY, JSON.stringify(this.currentCustomer));
    }

    this.notify();
    return cust;
  }

  // --- RIDER METHODS ---
  public getRiders(): RiderUser[] {
    return this.riders;
  }

  public getCurrentRider(): RiderUser | null {
    return this.currentRider;
  }

  public registerRider(data: {
    name: string;
    phone: string;
    vehicleNumber: string;
    vehicleModel?: string;
    aadhaarNumber: string;
    panNumber: string;
    idDocumentName?: string;
  }): RiderUser {
    const cleanPhone = data.phone.replace(/\D/g, '');
    const existing = this.riders.find((r) => r.phone.replace(/\D/g, '') === cleanPhone);

    if (existing) {
      this.currentRider = existing;
      localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(existing));
      this.notify();
      return existing;
    }

    const newRider: RiderUser = {
      id: 'rider-' + Date.now(),
      name: data.name.trim(),
      phone: data.phone.trim(),
      vehicleNumber: data.vehicleNumber.trim() || 'TS 09 NEW 9999',
      vehicleModel: data.vehicleModel?.trim() || 'Hero MotoCorp',
      aadhaarNumber: data.aadhaarNumber.trim(),
      panNumber: data.panNumber.trim(),
      idDocumentName: data.idDocumentName || 'Govt_ID_Proof.pdf',
      isVerified: true, // auto-verify for smooth testing
      isOnline: true,
      totalDeliveries: 0,
      rating: 5.0,
      createdAt: Date.now(),
    };

    this.riders.unshift(newRider);
    this.saveRiders();

    this.currentRider = newRider;
    localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(newRider));
    this.notify();
    return newRider;
  }

  public loginRider(phone: string): RiderUser | null {
    const cleanPhone = phone.replace(/\D/g, '');
    const found = this.riders.find((r) => r.phone.replace(/\D/g, '') === cleanPhone);

    if (found) {
      this.currentRider = found;
      localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(found));
      this.notify();
      return found;
    }
    return null;
  }

  public setCurrentRiderById(riderId: string) {
    const found = this.riders.find((r) => r.id === riderId);
    if (found) {
      this.currentRider = found;
      localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(found));
      this.notify();
    }
  }

  public logoutRider() {
    this.currentRider = null;
    localStorage.removeItem(CURRENT_RIDER_KEY);
    this.notify();
  }

  public updateRiderProfile(id: string, updates: Partial<RiderUser>): RiderUser | null {
    const r = this.riders.find((item) => item.id === id);
    if (!r) return null;

    if (updates.name !== undefined) r.name = updates.name.trim();
    if (updates.phone !== undefined) r.phone = updates.phone.trim();
    if (updates.vehicleNumber !== undefined) r.vehicleNumber = updates.vehicleNumber.trim();
    if (updates.vehicleModel !== undefined) r.vehicleModel = updates.vehicleModel.trim();
    if (updates.aadhaarNumber !== undefined) r.aadhaarNumber = updates.aadhaarNumber.trim();
    if (updates.panNumber !== undefined) r.panNumber = updates.panNumber.trim();
    if (updates.idDocumentName !== undefined) r.idDocumentName = updates.idDocumentName;

    this.saveRiders();

    if (this.currentRider && this.currentRider.id === id) {
      this.currentRider = { ...r };
      localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(this.currentRider));
    }

    this.notify();
    return r;
  }

  public toggleRiderStatus(riderId: string) {
    const r = this.riders.find((item) => item.id === riderId);
    if (r) {
      r.isOnline = !r.isOnline;
      this.saveRiders();
      if (this.currentRider?.id === riderId) {
        this.currentRider.isOnline = r.isOnline;
        localStorage.setItem(CURRENT_RIDER_KEY, JSON.stringify(this.currentRider));
      }
      this.notify();
    }
  }

  // --- ADMIN METHODS ---
  public getCurrentAdmin(): AdminUser | null {
    return this.currentAdmin;
  }

  public isAdminLoggedIn(): boolean {
    return !!this.currentAdmin;
  }

  public loginAdmin(usernameOrEmail: string, pass: string): boolean {
    if (
      (usernameOrEmail.toLowerCase() === 'admin' || usernameOrEmail.toLowerCase() === 'admin@foodhub.com') &&
      pass === 'admin123'
    ) {
      const admin: AdminUser = {
        id: 'admin-1',
        username: 'admin',
        email: 'admin@foodhub.com',
        name: 'System Administrator',
      };
      this.currentAdmin = admin;
      localStorage.setItem(CURRENT_ADMIN_KEY, JSON.stringify(admin));
      this.activePortal = 'ADMIN';
      localStorage.setItem(CURRENT_PORTAL_KEY, 'ADMIN');
      this.notify();
      return true;
    }
    return false;
  }

  public logoutAdmin() {
    this.currentAdmin = null;
    localStorage.removeItem(CURRENT_ADMIN_KEY);
    this.activePortal = 'USER';
    localStorage.setItem(CURRENT_PORTAL_KEY, 'USER');
    this.notify();
  }
}

export const multiAuthManager = new MultiAuthManager();
