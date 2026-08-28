import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, Category, Customer, Supplier, Purchase, Expense, 
  Employee, Branch, Warehouse, Sale, SaleItem, ReturnRecord, 
  ActivityLogItem, NotificationItem, AIInsight, SystemSettings, 
  NavigationTab, Language, Theme, CartItem, OCRScanResult 
} from '../types';

import { 
  INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_CUSTOMERS, 
  INITIAL_SUPPLIERS, INITIAL_EMPLOYEES, INITIAL_BRANCHES, 
  INITIAL_WAREHOUSES, INITIAL_SALES, INITIAL_PURCHASES, 
  INITIAL_EXPENSES, INITIAL_RETURNS, INITIAL_NOTIFICATIONS, 
  INITIAL_ACTIVITY_LOGS, INITIAL_AI_INSIGHTS, INITIAL_SETTINGS 
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface AppContextType {
  // State
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isRTL: boolean;
  
  // Data State
  products: Product[];
  categories: Category[];
  customers: Customer[];
  suppliers: Supplier[];
  purchases: Purchase[];
  expenses: Expense[];
  employees: Employee[];
  branches: Branch[];
  warehouses: Warehouse[];
  sales: Sale[];
  returns: ReturnRecord[];
  notifications: NotificationItem[];
  activityLogs: ActivityLogItem[];
  aiInsights: AIInsight[];
  settings: SystemSettings;
  
  // Quick UI Controls
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  isQuickAddOpen: boolean;
  setIsQuickAddOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  
  // POS Cart State
  posCart: CartItem[];
  selectedCustomerId: string | null;
  setSelectedCustomerId: (id: string | null) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, qty: number) => void;
  updateCartDiscount: (productId: string, discountPct: number) => void;
  clearCart: () => void;
  
  // Data Mutations
  createSale: (paymentMethod: Sale['paymentMethod'], notes?: string) => Sale | null;
  processReturn: (invoiceNumber: string, returnItems: { productId: string; quantity: number; unitPrice: number }[], reason: string) => boolean;
  createProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addStock: (productId: string, qty: number, warehouseId?: string) => void;
  transferStock: (productId: string, quantity: number, fromWarehouseId: string, toWarehouseId: string) => boolean;
  
  createCustomer: (customer: Omit<Customer, 'id' | 'totalSpent' | 'points' | 'loyaltyTier' | 'lastVisit'>) => Customer;
  updateCustomer: (customer: Customer) => void;
  deleteCustomer: (id: string) => void;
  addLoyaltyPoints: (customerId: string, points: number) => void;
  
  createSupplier: (supplier: Omit<Supplier, 'id' | 'productsCount' | 'totalPurchases' | 'balanceDebt' | 'lastPurchaseDate'>) => Supplier;
  updateSupplier: (supplier: Supplier) => void;
  
  createPurchase: (purchase: Omit<Purchase, 'id' | 'purchaseNumber' | 'date'>) => Purchase;
  addExpense: (expense: Omit<Expense, 'id'>) => Expense;
  
  approveOCRInvoice: (ocrResult: OCRScanResult) => void;
  applyAIPricing: (productId: string, newPrice: number) => void;
  runAutopilotFix: (insightId: string) => void;
  
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  resetDemoData: () => void;
  generateRandomSale: () => void;
  toggleOfflineMode: () => void;
  syncOfflineData: () => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  // Helper Calculations
  totalRevenue: number;
  totalProfit: number;
  totalExpenses: number;
  netProfit: number;
  lowStockCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'SMARTSTOCK_AI_PROTOTYPE_STATE_V1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setThemeState] = useState<Theme>('dark');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persistent Domain States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [purchases, setPurchases] = useState<Purchase[]>(INITIAL_PURCHASES);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [branches, setBranches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);
  const [sales, setSales] = useState<Sale[]>(INITIAL_SALES);
  const [returns, setReturns] = useState<ReturnRecord[]>(INITIAL_RETURNS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(INITIAL_ACTIVITY_LOGS);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>(INITIAL_AI_INSIGHTS);
  const [settings, setSettingsState] = useState<SystemSettings>(INITIAL_SETTINGS);

  // POS State
  const [posCart, setPosCart] = useState<CartItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  // Load from LocalStorage on mount if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.categories) setCategories(parsed.categories);
        if (parsed.customers) setCustomers(parsed.customers);
        if (parsed.suppliers) setSuppliers(parsed.suppliers);
        if (parsed.purchases) setPurchases(parsed.purchases);
        if (parsed.expenses) setExpenses(parsed.expenses);
        if (parsed.employees) setEmployees(parsed.employees);
        if (parsed.sales) setSales(parsed.sales);
        if (parsed.returns) setReturns(parsed.returns);
        if (parsed.settings) {
          setSettingsState(parsed.settings);
          setLanguageState(parsed.settings.language || 'en');
          setThemeState(parsed.settings.theme || 'dark');
        }
      }
    } catch (e) {
      console.warn('Could not load stored state:', e);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      const payload = {
        products, categories, customers, suppliers, purchases,
        expenses, employees, sales, returns, settings
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // safe ignore
    }
  }, [products, categories, customers, suppliers, purchases, expenses, employees, sales, returns, settings]);

  // Handle document language & HTML dir attribute for RTL
  const isRTL = language === 'ar';
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  // Handle theme class on body
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [theme]);

  // Toast System
  const addToast = (title: string, message: string, type: ToastMessage['type'] = 'info') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setSettingsState((prev) => ({ ...prev, language: lang }));
    addToast('Language Updated', `Switched interface language to ${lang.toUpperCase()}`, 'info');
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
    setSettingsState((prev) => ({ ...prev, theme: t }));
    addToast('Theme Changed', `Theme updated to ${t.toUpperCase()} mode`, 'info');
  };

  const updateSettings = (newSet: Partial<SystemSettings>) => {
    setSettingsState((prev) => {
      const updated = { ...prev, ...newSet };
      return updated;
    });
    addToast('Settings Saved', 'System configuration updated successfully', 'success');
  };

  // Helper log & notify
  const logActivity = (user: string, action: string, module: string, description: string, severity: ActivityLogItem['severity'] = 'info') => {
    const newLog: ActivityLogItem = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toLocaleString(),
      user,
      action,
      module,
      description,
      severity
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  const addNotification = (title: string, message: string, type: NotificationItem['type'] = 'info', actionTab?: NavigationTab) => {
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title,
      message,
      type,
      timestamp: 'Just now',
      read: false,
      actionTab
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Calculated Top-level KPIs
  const totalRevenue = sales
    .filter((s) => s.paymentStatus === 'paid')
    .reduce((sum, s) => sum + s.total, 0);

  const totalCostOfGoods = sales
    .filter((s) => s.paymentStatus === 'paid')
    .reduce((sum, s) => {
      const costOfItems = s.items.reduce((itemSum, item) => {
        const prod = products.find((p) => p.id === item.productId);
        const purchaseCost = prod ? prod.purchasePrice : item.price * 0.6;
        return itemSum + (purchaseCost * item.quantity);
      }, 0);
      return sum + costOfItems;
    }, 0);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalProfit = totalRevenue - totalCostOfGoods;
  const netProfit = totalProfit - totalExpenses;

  const lowStockCount = products.filter(
    (p) => p.stock <= p.minStock && p.status !== 'archived'
  ).length;

  // POS Cart functions
  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      addToast('Out of Stock', `${product.name} is currently out of stock.`, 'warning');
      return;
    }
    setPosCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          addToast('Stock Limit Reached', `Only ${product.stock} units available in stock.`, 'warning');
          return prev;
        }
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, discountPercentage: 0 }];
    });
    addToast('Added to Cart', `${product.name} added`, 'info');
  };

  const removeFromCart = (productId: string) => {
    setPosCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    const prod = products.find((p) => p.id === productId);
    if (prod && qty > prod.stock) {
      addToast('Stock Limit Reached', `Maximum available quantity is ${prod.stock}.`, 'warning');
      qty = prod.stock;
    }
    setPosCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const updateCartDiscount = (productId: string, discountPct: number) => {
    setPosCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, discountPercentage: Math.min(100, Math.max(0, discountPct)) }
          : item
      )
    );
  };

  const clearCart = () => {
    setPosCart([]);
    addToast('Cart Cleared', 'All items removed from cart', 'info');
  };

  // Complete Sale Engine
  const createSale = (paymentMethod: Sale['paymentMethod'], notes?: string): Sale | null => {
    if (posCart.length === 0) {
      addToast('Cart Empty', 'Please add products before completing payment.', 'warning');
      return null;
    }

    // 1. Calculate totals
    let subtotal = 0;
    let taxTotal = 0;
    let discountTotal = 0;

    const saleItems: SaleItem[] = posCart.map((cartItem) => {
      const p = cartItem.product;
      const basePrice = p.sellingPrice;
      const qty = cartItem.quantity;
      const itemSub = basePrice * qty;
      const itemDiscount = (itemSub * cartItem.discountPercentage) / 100;
      const discountedSub = itemSub - itemDiscount;
      const itemTax = (discountedSub * p.taxRate) / 100;
      const itemTotal = discountedSub;

      subtotal += itemSub;
      discountTotal += itemDiscount;
      taxTotal += itemTax;

      return {
        productId: p.id,
        name: p.name,
        sku: p.sku,
        price: basePrice,
        quantity: qty,
        discount: itemDiscount,
        tax: itemTax,
        total: itemTotal,
      };
    });

    const total = subtotal - discountTotal;
    const invNumber = 'INV-' + new Date().getFullYear() + '-' + (sales.length + 1).toString().padStart(4, '0');

    const customerObj = customers.find((c) => c.id === selectedCustomerId);

    const newSale: Sale = {
      id: 'sale-' + Date.now(),
      invoiceNumber: invNumber,
      customerId: selectedCustomerId || undefined,
      customerName: customerObj ? customerObj.name : 'Walk-in Customer',
      branchId: settings.activeBranchId,
      warehouseId: settings.activeWarehouseId,
      employeeId: 'emp-2',
      employeeName: settings.currentUserName.split(' ')[0] || 'Cashier',
      items: saleItems,
      subtotal,
      taxTotal,
      discountTotal,
      total,
      paymentMethod,
      paymentStatus: 'paid',
      timestamp: new Date().toLocaleString(),
      notes,
    };

    // 2. Update stock of products
    setProducts((prevProducts) => {
      return prevProducts.map((p) => {
        const cartItem = posCart.find((ci) => ci.product.id === p.id);
        if (cartItem) {
          const newStock = Math.max(0, p.stock - cartItem.quantity);
          const newStatus = newStock === 0 ? 'out_of_stock' : newStock <= p.minStock ? 'low_stock' : 'active';
          return { ...p, stock: newStock, status: newStatus };
        }
        return p;
      });
    });

    // 3. Update customer stats & loyalty points
    if (selectedCustomerId && customerObj) {
      const pointsEarned = Math.floor(total / settings.pointsRate);
      setCustomers((prev) =>
        prev.map((c) => {
          if (c.id === selectedCustomerId) {
            const newSpent = c.totalSpent + total;
            const newPoints = c.points + pointsEarned;
            let tier = c.loyaltyTier;
            if (newSpent >= 1500) tier = 'VIP Platinum';
            else if (newSpent >= 500) tier = 'Gold';
            else if (newSpent >= 200) tier = 'Silver';
            return {
              ...c,
              totalSpent: newSpent,
              points: newPoints,
              loyaltyTier: tier,
              lastVisit: new Date().toLocaleString(),
            };
          }
          return c;
        })
      );
    }

    // 4. Update sales list
    setSales((prev) => [newSale, ...prev]);

    // 5. Activity Log & Notifications
    logActivity(
      settings.currentUserName,
      'CREATE_SALE',
      'POS',
      `Completed sale ${invNumber} (${settings.currencySymbol}${total.toFixed(2)}) via ${paymentMethod}`,
      'success'
    );

    addNotification(
      'Sale Completed',
      `Invoice ${invNumber} generated for ${settings.currencySymbol}${total.toFixed(2)}.`,
      'success',
      'invoices'
    );

    addToast('Sale Completed!', `Invoice ${invNumber} created successfully.`, 'success');
    setPosCart([]);
    setSelectedCustomerId(null);

    return newSale;
  };

  // Process Return Engine
  const processReturn = (
    invoiceNumber: string,
    returnItems: { productId: string; quantity: number; unitPrice: number }[],
    reason: string
  ): boolean => {
    const sale = sales.find((s) => s.invoiceNumber === invoiceNumber);
    if (!sale) {
      addToast('Error', `Invoice ${invoiceNumber} not found.`, 'error');
      return false;
    }

    let totalRefund = 0;
    const formattedReturnItems = returnItems.map((ri) => {
      const prod = products.find((p) => p.id === ri.productId);
      const refundAmt = ri.quantity * ri.unitPrice;
      totalRefund += refundAmt;
      return {
        productId: ri.productId,
        name: prod ? prod.name : 'Product',
        quantity: ri.quantity,
        unitPrice: ri.unitPrice,
        refundAmount: refundAmt,
      };
    });

    // 1. Restock products
    setProducts((prev) =>
      prev.map((p) => {
        const match = returnItems.find((ri) => ri.productId === p.id);
        if (match) {
          const newStock = p.stock + match.quantity;
          const status = newStock <= p.minStock ? 'low_stock' : 'active';
          return { ...p, stock: newStock, status };
        }
        return p;
      })
    );

    // 2. Adjust sale paymentStatus
    setSales((prev) =>
      prev.map((s) => (s.invoiceNumber === invoiceNumber ? { ...s, paymentStatus: 'refunded' as const } : s))
    );

    // 3. Create return record
    const returnRecord: ReturnRecord = {
      id: 'ret-' + Date.now(),
      invoiceNumber,
      saleId: sale.id,
      customerName: sale.customerName || 'Customer',
      date: new Date().toLocaleString(),
      items: formattedReturnItems,
      totalRefund,
      reason,
      branchId: settings.activeBranchId,
    };

    setReturns((prev) => [returnRecord, ...prev]);

    // 4. Activity Log & Notification
    logActivity(
      settings.currentUserName,
      'PROCESS_RETURN',
      'Returns',
      `Processed return for ${invoiceNumber}: ${settings.currencySymbol}${totalRefund.toFixed(2)} refunded. Reason: ${reason}`,
      'warning'
    );

    addNotification(
      'Return Processed',
      `Refund of ${settings.currencySymbol}${totalRefund.toFixed(2)} recorded for ${invoiceNumber}.`,
      'warning',
      'returns'
    );

    addToast('Return Processed', `Refund of ${settings.currencySymbol}${totalRefund.toFixed(2)} completed.`, 'success');
    return true;
  };

  // Product CRUD
  const createProduct = (productData: Omit<Product, 'id'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + Date.now(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    logActivity(settings.currentUserName, 'CREATE_PRODUCT', 'Products', `Created product ${newProduct.name} (SKU: ${newProduct.sku})`);
    addToast('Product Created', `${newProduct.name} added to inventory.`, 'success');
    return newProduct;
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
    logActivity(settings.currentUserName, 'UPDATE_PRODUCT', 'Products', `Updated product details for ${updatedProduct.name}`);
    addToast('Product Updated', `${updatedProduct.name} changes saved.`, 'info');
  };

  const deleteProduct = (id: string) => {
    const prod = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (prod) {
      logActivity(settings.currentUserName, 'DELETE_PRODUCT', 'Products', `Deleted product ${prod.name}`);
      addToast('Product Deleted', `${prod.name} has been removed.`, 'warning');
    }
  };

  const addStock = (productId: string, qty: number, _warehouseId?: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newStock = p.stock + qty;
          const status = newStock <= p.minStock ? 'low_stock' : 'active';
          return { ...p, stock: newStock, status };
        }
        return p;
      })
    );
    const prod = products.find((p) => p.id === productId);
    logActivity(settings.currentUserName, 'ADJUST_STOCK', 'Inventory', `Added +${qty} units to ${prod?.name || productId}`);
    addToast('Stock Updated', `Added +${qty} units to stock.`, 'success');
  };

  const transferStock = (productId: string, quantity: number, fromWarehouseId: string, toWarehouseId: string): boolean => {
    const prod = products.find((p) => p.id === productId);
    if (!prod || prod.stock < quantity) {
      addToast('Transfer Error', 'Insufficient stock to perform transfer.', 'error');
      return false;
    }
    logActivity(
      settings.currentUserName,
      'TRANSFER_STOCK',
      'Warehouses',
      `Transferred ${quantity} units of ${prod.name} from Warehouse ${fromWarehouseId} to ${toWarehouseId}`
    );
    addToast('Stock Transferred', `${quantity} units transferred successfully.`, 'success');
    return true;
  };

  // Customer CRUD & Loyalty
  const createCustomer = (custData: Omit<Customer, 'id' | 'totalSpent' | 'points' | 'loyaltyTier' | 'lastVisit'>): Customer => {
    const newCust: Customer = {
      ...custData,
      id: 'cust-' + Date.now(),
      totalSpent: 0,
      points: 0,
      loyaltyTier: 'Bronze',
      lastVisit: new Date().toLocaleString(),
    };
    setCustomers((prev) => [newCust, ...prev]);
    logActivity(settings.currentUserName, 'CREATE_CUSTOMER', 'Customers', `Registered new customer: ${newCust.name}`);
    addToast('Customer Created', `${newCust.name} added to CRM.`, 'success');
    return newCust;
  };

  const updateCustomer = (cust: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === cust.id ? cust : c)));
    addToast('Customer Updated', `Customer ${cust.name} profile updated.`, 'info');
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    addToast('Customer Removed', 'Customer deleted from records.', 'warning');
  };

  const addLoyaltyPoints = (customerId: string, pts: number) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === customerId) {
          return { ...c, points: c.points + pts };
        }
        return c;
      })
    );
    addToast('Points Added', `Added +${pts} loyalty points to customer.`, 'success');
  };

  // Supplier CRUD & Purchases
  const createSupplier = (supData: Omit<Supplier, 'id' | 'productsCount' | 'totalPurchases' | 'balanceDebt' | 'lastPurchaseDate'>): Supplier => {
    const newSup: Supplier = {
      ...supData,
      id: 'sup-' + Date.now(),
      productsCount: 0,
      totalPurchases: 0,
      balanceDebt: 0,
      lastPurchaseDate: new Date().toISOString().split('T')[0],
    };
    setSuppliers((prev) => [newSup, ...prev]);
    addToast('Supplier Created', `${newSup.name} registered.`, 'success');
    return newSup;
  };

  const updateSupplier = (sup: Supplier) => {
    setSuppliers((prev) => prev.map((s) => (s.id === sup.id ? sup : s)));
    addToast('Supplier Updated', `${sup.name} saved.`, 'info');
  };

  const createPurchase = (purchData: Omit<Purchase, 'id' | 'purchaseNumber' | 'date'>): Purchase => {
    const poNum = 'PO-' + new Date().getFullYear() + '-' + (purchases.length + 1).toString().padStart(3, '0');
    const newPurch: Purchase = {
      ...purchData,
      id: 'purch-' + Date.now(),
      purchaseNumber: poNum,
      date: new Date().toISOString().split('T')[0],
    };

    // 1. Increase inventory stock
    setProducts((prev) =>
      prev.map((p) => {
        const purchasedItem = newPurch.items.find((item) => item.productId === p.id);
        if (purchasedItem) {
          const newStock = p.stock + purchasedItem.quantity;
          const status = newStock <= p.minStock ? 'low_stock' : 'active';
          return { ...p, stock: newStock, status };
        }
        return p;
      })
    );

    // 2. Update Supplier purchase totals & balance debt
    setSuppliers((prev) =>
      prev.map((s) => {
        if (s.id === newPurch.supplierId) {
          return {
            ...s,
            totalPurchases: s.totalPurchases + newPurch.totalCost,
            balanceDebt: s.balanceDebt + (newPurch.status === 'completed' ? 0 : newPurch.totalCost),
            lastPurchaseDate: newPurch.date,
          };
        }
        return s;
      })
    );

    setPurchases((prev) => [newPurch, ...prev]);
    logActivity(settings.currentUserName, 'CREATE_PURCHASE', 'Purchases', `Created Purchase Order ${poNum} ($${newPurch.totalCost}) from ${newPurch.supplierName}`);
    addToast('Purchase Created', `Purchase ${poNum} generated and stock updated.`, 'success');
    return newPurch;
  };

  const addExpense = (expData: Omit<Expense, 'id'>): Expense => {
    const newExp: Expense = {
      ...expData,
      id: 'exp-' + Date.now(),
    };
    setExpenses((prev) => [newExp, ...prev]);
    logActivity(settings.currentUserName, 'ADD_EXPENSE', 'Accounting', `Recorded expense: ${newExp.title} ($${newExp.amount})`);
    addToast('Expense Recorded', `${newExp.title} added to accounting logs.`, 'success');
    return newExp;
  };

  // OCR Approval Engine
  const approveOCRInvoice = (ocrResult: OCRScanResult) => {
    let supplier = suppliers.find((s) => s.name.toLowerCase().includes(ocrResult.supplierName.toLowerCase()));
    if (!supplier) {
      supplier = createSupplier({
        name: ocrResult.supplierName,
        contactPerson: 'Accounts Dept',
        phone: '+213 21 00 00 00',
        email: 'billing@' + ocrResult.supplierName.toLowerCase().replace(/\s+/g, '') + '.com',
        address: 'Scanned Address',
      });
    }

    const purchaseItems = ocrResult.items.map((item) => {
      let existingProd = products.find((p) => p.name.toLowerCase().includes(item.name.toLowerCase()));
      if (!existingProd) {
        existingProd = createProduct({
          name: item.name,
          sku: 'OCR-' + Math.floor(1000 + Math.random() * 9000),
          barcode: '613' + Math.floor(10000000 + Math.random() * 90000000),
          category: item.suggestedCategory || 'Fresh Grocery',
          brand: ocrResult.supplierName,
          purchasePrice: item.unitPrice,
          sellingPrice: +(item.unitPrice * 1.5).toFixed(2),
          taxRate: 19,
          stock: item.quantity,
          minStock: 10,
          maxStock: 100,
          unit: 'Unit',
          warehouseId: settings.activeWarehouseId,
          branchId: settings.activeBranchId,
          supplierId: supplier!.id,
          status: 'active',
        });
      }
      return {
        productId: existingProd.id,
        name: existingProd.name,
        unitCost: item.unitPrice,
        quantity: item.quantity,
        totalCost: item.total,
      };
    });

    createPurchase({
      supplierId: supplier.id,
      supplierName: supplier.name,
      branchId: settings.activeBranchId,
      warehouseId: settings.activeWarehouseId,
      items: purchaseItems,
      taxTotal: ocrResult.taxAmount,
      discountTotal: ocrResult.discountAmount,
      totalCost: ocrResult.totalAmount,
      status: 'completed',
      paymentMethod: 'Bank Transfer',
    });

    addToast('OCR Invoice Imported', `Imported invoice from ${ocrResult.supplierName} and updated stock!`, 'success');
  };

  // AI Actions
  const applyAIPricing = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, sellingPrice: newPrice } : p))
    );
    setAiInsights((prev) =>
      prev.map((insight) =>
        insight.actionData?.productId === productId ? { ...insight, resolved: true } : insight
      )
    );
    const prod = products.find((p) => p.id === productId);
    logActivity(settings.currentUserName, 'AI_PRICING_APPLY', 'AI Center', `AI optimized selling price for ${prod?.name} to $${newPrice.toFixed(2)}`);
    addToast('AI Price Applied', `Updated price for ${prod?.name} to ${settings.currencySymbol}${newPrice.toFixed(2)}`, 'success');
  };

  const runAutopilotFix = (insightId: string) => {
    const insight = aiInsights.find((i) => i.id === insightId);
    if (!insight) return;

    if (insight.actionType === 'reorder_stock' && insight.actionData) {
      const prod = products.find((p) => p.id === insight.actionData.productId);
      if (prod) {
        addStock(prod.id, insight.actionData.recommendedQty || 50, settings.activeWarehouseId);
      }
    } else if (insight.actionType === 'apply_pricing' && insight.actionData) {
      applyAIPricing(insight.actionData.productId, insight.actionData.newPrice);
    }

    setAiInsights((prev) =>
      prev.map((i) => (i.id === insightId ? { ...i, resolved: true } : i))
    );

    addToast('Autopilot Executed', `Executed AI action: "${insight.title}"`, 'success');
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setCustomers(INITIAL_CUSTOMERS);
    setSuppliers(INITIAL_SUPPLIERS);
    setPurchases(INITIAL_PURCHASES);
    setExpenses(INITIAL_EXPENSES);
    setEmployees(INITIAL_EMPLOYEES);
    setBranches(INITIAL_BRANCHES);
    setWarehouses(INITIAL_WAREHOUSES);
    setSales(INITIAL_SALES);
    setReturns(INITIAL_RETURNS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setAiInsights(INITIAL_AI_INSIGHTS);
    setSettingsState(INITIAL_SETTINGS);
    setPosCart([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    addToast('Demo Reset', 'All data reset to clean initial prototype state.', 'info');
  };

  const generateRandomSale = () => {
    if (products.length === 0) return;
    const randomProd1 = products[Math.floor(Math.random() * products.length)];
    const randomProd2 = products[Math.floor(Math.random() * products.length)];
    const cust = customers[Math.floor(Math.random() * customers.length)];
    
    // Quick temp cart build
    setPosCart([
      { product: randomProd1, quantity: Math.floor(Math.random() * 2) + 1, discountPercentage: 0 },
      { product: randomProd2, quantity: 1, discountPercentage: 5 },
    ]);
    setSelectedCustomerId(cust.id);

    setTimeout(() => {
      createSale('card', 'Generated via AI simulator');
    }, 100);
  };

  const toggleOfflineMode = () => {
    const newOffline = !settings.offlineMode;
    setSettingsState((prev) => ({ ...prev, offlineMode: newOffline }));
    if (newOffline) {
      addToast('Offline Simulation Active', 'All POS transactions will buffer in LocalState until synced.', 'warning');
    } else {
      syncOfflineData();
    }
  };

  const syncOfflineData = () => {
    addToast('Syncing Data...', 'Connecting to simulated local node...', 'info');
    setTimeout(() => {
      addToast('Sync Complete', '0 conflicts found. 100% data synchronized.', 'success');
    }, 1200);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    addToast('Notifications Cleared', 'All notifications dismissed.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        language,
        setLanguage,
        theme,
        setTheme,
        isRTL,
        products,
        categories,
        customers,
        suppliers,
        purchases,
        expenses,
        employees,
        branches,
        warehouses,
        sales,
        returns,
        notifications,
        activityLogs,
        aiInsights,
        settings,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isQuickAddOpen,
        setIsQuickAddOpen,
        toasts,
        addToast,
        removeToast,
        posCart,
        selectedCustomerId,
        setSelectedCustomerId,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartDiscount,
        clearCart,
        createSale,
        processReturn,
        createProduct,
        updateProduct,
        deleteProduct,
        addStock,
        transferStock,
        createCustomer,
        updateCustomer,
        deleteCustomer,
        addLoyaltyPoints,
        createSupplier,
        updateSupplier,
        createPurchase,
        addExpense,
        approveOCRInvoice,
        applyAIPricing,
        runAutopilotFix,
        updateSettings,
        resetDemoData,
        generateRandomSale,
        toggleOfflineMode,
        syncOfflineData,
        markNotificationRead,
        clearAllNotifications,
        totalRevenue,
        totalProfit,
        totalExpenses,
        netProfit,
        lowStockCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
