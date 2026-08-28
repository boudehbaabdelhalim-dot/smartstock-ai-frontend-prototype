export type Language = 'ar' | 'fr' | 'en';
export type Theme = 'dark' | 'light';
export type UserRole = 'admin' | 'manager' | 'cashier' | 'waiter' | 'warehouse' | 'accountant';

export type NavigationTab = 
  | 'dashboard' 
  | 'pos' 
  | 'products' 
  | 'inventory' 
  | 'warehouses' 
  | 'purchases' 
  | 'suppliers' 
  | 'customers' 
  | 'loyalty' 
  | 'invoices' 
  | 'returns'
  | 'accounting' 
  | 'analytics' 
  | 'reports' 
  | 'employees' 
  | 'branches' 
  | 'ai-center' 
  | 'ai-autopilot' 
  | 'barcode' 
  | 'camera' 
  | 'ocr' 
  | 'customer-portal' 
  | 'settings';

export interface Product {
  id: string;
  name: string;
  nameAr?: string;
  nameFr?: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  purchasePrice: number;
  sellingPrice: number;
  taxRate: number; // percentage e.g. 19 for 19%
  stock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  warehouseId: string;
  branchId: string;
  supplierId?: string;
  image?: string;
  description?: string;
  ingredients?: string;
  allergens?: string;
  calories?: number;
  protein?: number;
  sugar?: number;
  fat?: number;
  status: 'active' | 'low_stock' | 'out_of_stock' | 'archived';
  isFavorite?: boolean;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  nameFr: string;
  icon?: string;
  count?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  discountPercentage: number;
  notes?: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  discount: number;
  tax: number;
  total: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerId?: string;
  customerName?: string;
  branchId: string;
  warehouseId: string;
  employeeId: string;
  employeeName: string;
  items: SaleItem[];
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'visa' | 'bank_transfer' | 'digital_wallet' | 'crypto';
  paymentStatus: 'paid' | 'pending' | 'refunded' | 'partially_refunded';
  timestamp: string;
  notes?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalSpent: number;
  points: number;
  loyaltyTier: 'Bronze' | 'Silver' | 'Gold' | 'VIP Platinum';
  lastVisit: string;
  notes?: string;
}

export interface Reservation {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  tableNumber?: string;
  notes?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  productsCount: number;
  totalPurchases: number;
  balanceDebt: number; // Debt owed to supplier
  lastPurchaseDate: string;
}

export interface PurchaseItem {
  productId: string;
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

export interface Purchase {
  id: string;
  purchaseNumber: string;
  supplierId: string;
  supplierName: string;
  branchId: string;
  warehouseId: string;
  items: PurchaseItem[];
  taxTotal: number;
  discountTotal: number;
  totalCost: number;
  status: 'completed' | 'pending' | 'draft';
  date: string;
  paymentMethod: string;
}

export interface Expense {
  id: string;
  category: 'rent' | 'salary' | 'utilities' | 'logistics' | 'marketing' | 'maintenance' | 'other';
  title: string;
  amount: number;
  date: string;
  branchId: string;
  paymentMethod: string;
  notes?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  branchId: string;
  salary: number;
  salesCount: number;
  totalRevenueGenerated: number;
  performanceScore: number; // 0 - 100
  status: 'active' | 'on_leave' | 'inactive';
}

export interface Branch {
  id: string;
  name: string;
  location: string;
  phone: string;
  managerName: string;
  status: 'active' | 'maintenance';
  monthlyRevenueTarget: number;
}

export interface Warehouse {
  id: string;
  name: string;
  branchId: string;
  capacityUnits: number;
  usedCapacityUnits: number;
  manager: string;
}

export interface ReturnItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  refundAmount: number;
}

export interface ReturnRecord {
  id: string;
  invoiceNumber: string;
  saleId: string;
  customerName: string;
  date: string;
  items: ReturnItem[];
  totalRefund: number;
  reason: string;
  branchId: string;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  description: string;
  severity?: 'info' | 'warning' | 'success' | 'alert';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  actionTab?: NavigationTab;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: 'forecasting' | 'pricing' | 'fraud' | 'stock' | 'autopilot';
  impact: 'high' | 'medium' | 'low';
  confidenceScore: number; // e.g. 94%
  actionLabel?: string;
  actionType?: 'apply_pricing' | 'reorder_stock' | 'flag_anomaly' | 'run_audit' | 'navigate';
  actionData?: any;
  resolved?: boolean;
}

export interface OCRScanResult {
  supplierName: string;
  invoiceNumber: string;
  date: string;
  items: {
    name: string;
    quantity: number;
    unitPrice: number;
    total: number;
    suggestedCategory?: string;
  }[];
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  rawText: string;
  confidence: number;
}

export interface SystemSettings {
  storeName: string;
  logoText: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  currencySymbol: string;
  taxRate: number;
  invoiceThankYouMessage: string;
  pointsRate: number; // e.g., 100 currency units = 1 point
  pointsValue: number; // e.g., 1 point = 1 currency unit discount
  aiAutoPricingEnabled: boolean;
  aiFraudThreshold: 'strict' | 'moderate' | 'relaxed';
  theme: Theme;
  language: Language;
  offlineMode: boolean;
  activeBranchId: string;
  activeWarehouseId: string;
  currentUserRole: UserRole;
  currentUserName: string;
}
