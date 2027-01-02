import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../../data/products';

const AdminContext = createContext(null);

const INITIAL_CATEGORIES = [
  { id: 'cat-1', name: 'Watches', slug: 'watches', description: 'Luxury mechanical & quartz timepieces', order: 1, active: true, banner: '/images/hero/home-hero-2.jpg', thumbnail: '/images/home/circle-watch.png' },
  { id: 'cat-2', name: 'Wallets', slug: 'wallets', description: 'Handcrafted full-grain leather wallets', order: 2, active: true, banner: '/images/wallets/wallet-hero-2.jpg', thumbnail: '/images/home/card-wallet.png' },
  { id: 'cat-3', name: 'Bags', slug: 'bags', description: 'Refined everyday luxury carry & totes', order: 3, active: true, banner: '/images/bags/bag-hero-2.jpg', thumbnail: '/images/home/card-bag.png' },
  { id: 'cat-4', name: 'Shoes', slug: 'shoes', description: 'Artisanal leather footwear', order: 4, active: true, banner: '', thumbnail: '' },
  { id: 'cat-5', name: 'Clothing', slug: 'clothing', description: 'Tailored luxury essentials', order: 5, active: true, banner: '', thumbnail: '' },
  { id: 'cat-6', name: 'Sunglasses', slug: 'sunglasses', description: 'Polarized acetate & titanium frames', order: 6, active: true, banner: '', thumbnail: '' },
  { id: 'cat-7', name: 'Perfumes', slug: 'perfumes', description: 'Signature oud & botanical extracts', order: 7, active: true, banner: '', thumbnail: '' },
  { id: 'cat-8', name: 'Accessories', slug: 'accessories', description: 'Watch straps, winders & care kits', order: 8, active: true, banner: '', thumbnail: '' },
];

const INITIAL_ORDERS = [
  {
    id: 'DWR1287',
    customerName: 'Ahmed Khan',
    customerEmail: 'ahmed.khan@example.com',
    customerPhone: '+92 300 4128910',
    address: 'House 14, Street 6, Gulberg III, Lahore',
    items: [
      { productId: 'dw-fm-000', name: 'DAWRAN French Muller', color: 'Crimson Red', qty: 1, price: 45000, image: '/images/watches/fm-red.png' },
    ],
    subtotal: 45000,
    discount: 0,
    delivery: 0,
    total: 45000,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    status: 'Pending',
    date: '2026-12-31 14:20',
    timeAgo: '2m ago',
    notes: 'Call before delivery.',
    timeline: [{ status: 'Pending', time: '2026-12-31 14:20', note: 'Order placed by customer' }],
  },
  {
    id: 'DWR1286',
    customerName: 'Sara Malik',
    customerEmail: 'sara.malik@example.com',
    customerPhone: '+92 321 8891234',
    address: 'Flat 4B, Clifton Block 5, Karachi',
    items: [
      { productId: 'dw-maturi-005', name: 'DAWRAN Maturi', color: 'Emerald / Silver', qty: 1, price: 32000, image: '/images/watches/maturi-1.png' },
    ],
    subtotal: 32000,
    discount: 0,
    delivery: 0,
    total: 32000,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    status: 'Delivered',
    date: '2026-12-31 11:05',
    timeAgo: '5m ago',
    notes: 'Gift wrapped.',
    timeline: [
      { status: 'Pending', time: '2026-12-29 10:00', note: 'Order placed' },
      { status: 'Confirmed', time: '2026-12-29 12:00', note: 'Payment verified' },
      { status: 'Shipped', time: '2026-12-30 09:00', note: 'Dispatched via TCS' },
      { status: 'Delivered', time: '2026-12-31 11:05', note: 'Signed by recipient' },
    ],
  },
  {
    id: 'DWR1285',
    customerName: 'Ali Raza',
    customerEmail: 'ali.raza@example.com',
    customerPhone: '+92 333 5541209',
    address: 'Sector F-7/2, Street 19, Islamabad',
    items: [
      { productId: 'dw-naviforce-006', name: 'DAWRAN Naviforce', color: 'Navy / Charcoal', qty: 1, price: 28500, image: '/images/watches/naviforce-1.png' },
    ],
    subtotal: 28500,
    discount: 0,
    delivery: 0,
    total: 28500,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    status: 'Shipped',
    date: '2026-12-30 16:40',
    timeAgo: '8m ago',
    notes: '',
    timeline: [
      { status: 'Pending', time: '2026-12-30 14:00', note: 'Order placed' },
      { status: 'Shipped', time: '2026-12-30 16:40', note: 'Out for dispatch' },
    ],
  },
  {
    id: 'DWR1284',
    customerName: 'Fatima Noor',
    customerEmail: 'fatima.noor@example.com',
    customerPhone: '+92 345 9012233',
    address: 'Phase 5, DHA, Lahore',
    items: [
      { productId: 'dw-rolex-couple-007', name: 'DAWRAN Rolex Couple Set', color: 'Champagne Gold', qty: 1, price: 67000, image: '/images/watches/rolex-couple-1.png' },
    ],
    subtotal: 67000,
    discount: 0,
    delivery: 0,
    total: 67000,
    paymentMethod: 'Online Payment',
    paymentStatus: 'Paid',
    status: 'Processing',
    date: '2026-12-30 13:15',
    timeAgo: '12m ago',
    notes: 'Priority engraving requested.',
    timeline: [
      { status: 'Pending', time: '2026-12-30 12:00', note: 'Order placed' },
      { status: 'Processing', time: '2026-12-30 13:15', note: 'Quality check in progress' },
    ],
  },
  {
    id: 'DWR1283',
    customerName: 'Usman Tariq',
    customerEmail: 'usman.tariq@example.com',
    customerPhone: '+92 301 7788990',
    address: 'Model Town, Block C, Multan',
    items: [
      { productId: 'dw-casio-001', name: 'DAWRAN Casio Original', color: 'Silver / Black Dial', qty: 1, price: 22000, image: '/images/watches/casio-1.png' },
    ],
    subtotal: 22000,
    discount: 0,
    delivery: 0,
    total: 22000,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    status: 'Confirmed',
    date: '2026-12-30 10:00',
    timeAgo: '15m ago',
    notes: '',
    timeline: [
      { status: 'Pending', time: '2026-12-30 09:30', note: 'Order placed' },
      { status: 'Confirmed', time: '2026-12-30 10:00', note: 'Confirmed by admin' },
    ],
  },
];

const INITIAL_CUSTOMERS = [
  { id: 'cust-1', name: 'Ahmed Khan', email: 'ahmed.khan@example.com', phone: '+92 300 4128910', registeredAt: '2026-10-12', ordersCount: 4, totalSpent: 168000, status: 'Active', address: 'Gulberg III, Lahore' },
  { id: 'cust-2', name: 'Sara Malik', email: 'sara.malik@example.com', phone: '+92 321 8891234', registeredAt: '2026-11-04', ordersCount: 2, totalSpent: 84000, status: 'Active', address: 'Clifton Block 5, Karachi' },
  { id: 'cust-3', name: 'Ali Raza', email: 'ali.raza@example.com', phone: '+92 333 5541209', registeredAt: '2026-09-22', ordersCount: 5, totalSpent: 215000, status: 'Active', address: 'Sector F-7/2, Islamabad' },
  { id: 'cust-4', name: 'Fatima Noor', email: 'fatima.noor@example.com', phone: '+92 345 9012233', registeredAt: '2026-12-01', ordersCount: 1, totalSpent: 67000, status: 'Active', address: 'Phase 5, DHA, Lahore' },
  { id: 'cust-5', name: 'Ayesha Khan', email: 'ayesha.k@example.com', phone: '+92 312 4455667', registeredAt: '2026-12-18', ordersCount: 3, totalSpent: 112500, status: 'Active', address: 'Bahria Town, Rawalpindi' },
];

const INITIAL_CONVERSATIONS = [
  {
    id: 'conv-1',
    customerName: 'Ayesha Khan',
    customerEmail: 'ayesha.k@example.com',
    online: true,
    unread: 2,
    pinned: true,
    archived: false,
    lastTime: '5m ago',
    messages: [
      { id: 'm-1', sender: 'customer', text: 'Assalam-o-Alaikum, is the DAWRAN Rolex Diamond in stock?', time: '14:10', read: true },
      { id: 'm-2', sender: 'admin', text: 'Wa-Alaikum-Assalam Ayesha! Yes, all 5 color variants are available.', time: '14:12', read: true },
      { id: 'm-3', sender: 'customer', text: 'Great! Can I get express delivery to Rawalpindi?', time: '14:15', read: false },
    ],
  },
  {
    id: 'conv-2',
    customerName: 'Ahmed Khan',
    customerEmail: 'ahmed.khan@example.com',
    online: false,
    unread: 0,
    pinned: false,
    archived: false,
    lastTime: '1h ago',
    messages: [
      { id: 'm-4', sender: 'customer', text: 'Please confirm my order #DWR1287.', time: '13:05', read: true },
      { id: 'm-5', sender: 'admin', text: 'Thank you for contacting DAWRAN. Your order #DWR1287 is received and being confirmed.', time: '13:10', read: true },
    ],
  },
];

const INITIAL_COUPONS = [
  { id: 'cpn-1', code: 'WINTER25', type: 'percentage', value: 25, minOrder: 20000, maxDiscount: 15000, expiry: '2027-02-28', usageLimit: 200, usedCount: 48, active: true },
  { id: 'cpn-2', code: 'NY2027', type: 'percentage', value: 20, minOrder: 15000, maxDiscount: 12000, expiry: '2027-01-31', usageLimit: 500, usedCount: 112, active: true },
  { id: 'cpn-3', code: 'DAWRAN10', type: 'percentage', value: 10, minOrder: 10000, maxDiscount: 8000, expiry: '2027-12-31', usageLimit: 1000, usedCount: 230, active: true },
];

const INITIAL_REVIEWS = [
  { id: 'rev-1', customerName: 'Hamza Tariq', productName: 'DAWRAN Royal Integrated', rating: 5, text: 'The brushed steel finish and weight on the wrist feel truly international.', date: '2026-12-28', verified: true, status: 'Approved', reply: 'Thank you for choosing DAWRAN, Hamza!' },
  { id: 'rev-2', customerName: 'Sara Malik', productName: 'DAWRAN Maturi', rating: 5, text: 'Emerald skeleton dial looks stunning in person.', date: '2026-12-29', verified: true, status: 'Approved', reply: '' },
  { id: 'rev-3', customerName: 'Bilal Mahmood', productName: 'DAWRAN French Muller', rating: 4, text: 'Very comfortable vented rubber strap and bold case.', date: '2026-12-30', verified: false, status: 'Pending', reply: '' },
];

const INITIAL_NOTIFICATIONS = [
  { id: 'not-1', type: 'order', title: 'New Order #DWR1287', message: 'Ahmed Khan placed an order for PKR 45,000', time: '2m ago', read: false },
  { id: 'not-2', type: 'message', title: 'New Message from Ayesha Khan', message: 'Can I get express delivery to Rawalpindi?', time: '5m ago', read: false },
  { id: 'not-3', type: 'inventory', title: 'Low Stock Alert', message: 'DAWRAN Rolex Diamond has 4 units remaining.', time: '18m ago', read: false },
  { id: 'not-4', type: 'review', title: 'New Review Submitted', message: 'Bilal Mahmood left a 4-star review on DAWRAN French Muller.', time: '1h ago', read: true },
];

const INITIAL_CMS = {
  heroHeading: 'DAWRAN — LUXURY LIFESTYLE',
  heroDescription: 'Handcrafted timepieces, full-grain leather wallets, and signature bags built to endure.',
  heroButtonText: 'Shop Collection',
  aboutHeadline: 'STAND OUT IN THE CROWD',
  contactEmail: 'concierge@dawran.pk',
  contactPhone: '+92 300 0000000',
  footerTagline: 'More than a watch. A statement of time.',
  shippingPolicy: 'Complimentary express shipping across Pakistan on orders above PKR 25,000.',
  returnPolicy: '7-day no-questions-asked return & exchange policy.',
};

const INITIAL_SETTINGS = {
  storeName: 'DAWRAN STORE',
  currency: 'PKR',
  deliveryCharge: 500,
  freeShippingThreshold: 25000,
  estimatedDelivery: '2–4 Business Days',
  codEnabled: true,
  bankTransferEnabled: true,
  onlinePaymentEnabled: true,
};

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('dawran_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('dawran_admin_products');
      if (saved) return JSON.parse(saved);
    } catch {}
    return PRODUCTS.map((p, idx) => ({
      ...p,
      stock: p.inStock ? 18 + (idx % 12) : 0,
      lowStockThreshold: 5,
      costPrice: Math.round(p.price * 0.62),
      status: p.inStock ? 'Published' : 'Out of Stock',
      dateAdded: '2026-12-15',
      salesCount: 152 - idx * 8,
    }));
  });

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('dawran_admin_categories');
      return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    } catch {
      return INITIAL_CATEGORIES;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('dawran_admin_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [cmsContent, setCmsContent] = useState(INITIAL_CMS);
  const [storeSettings, setStoreSettings] = useState(INITIAL_SETTINGS);
  const [priceHistory, setPriceHistory] = useState([
    { id: 'ph-1', productName: 'DAWRAN French Muller', oldPrice: 62000, newPrice: 58999, date: '2026-12-28', admin: 'Super Admin' },
  ]);
  const [activityLogs, setActivityLogs] = useState([
    { id: 'act-1', action: 'Updated price for DAWRAN French Muller', user: 'Super Admin', time: '8m ago' },
    { id: 'act-2', action: 'Marked order #DWR1286 as Delivered', user: 'Super Admin', time: '25m ago' },
    { id: 'act-3', action: 'Created coupon WINTER25', user: 'Super Admin', time: '1h ago' },
  ]);

  useEffect(() => {
    try {
      if (adminUser) localStorage.setItem('dawran_admin_user', JSON.stringify(adminUser));
      else localStorage.removeItem('dawran_admin_user');
    } catch {}
  }, [adminUser]);

  useEffect(() => {
    try {
      localStorage.setItem('dawran_admin_products', JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('dawran_admin_categories', JSON.stringify(categories));
    } catch {}
  }, [categories]);

  useEffect(() => {
    try {
      localStorage.setItem('dawran_admin_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  const logActivity = (action) => {
    setActivityLogs((prev) => [
      { id: `act-${Date.now()}`, action, user: adminUser?.role || 'Super Admin', time: 'Just now' },
      ...prev.slice(0, 29),
    ]);
  };

  const loginAdmin = (email, role = 'Super Admin') => {
    const user = {
      name: 'Admin',
      email,
      role,
      avatar: '/images/dawran-vision-editorial.jpg',
    };
    setAdminUser(user);
    logActivity(`Signed in as ${role}`);
  };

  const logoutAdmin = () => {
    setAdminUser(null);
  };

  const switchRole = (role) => {
    if (!adminUser) return;
    setAdminUser({ ...adminUser, role });
    logActivity(`Switched role to ${role}`);
  };

  // Product CRUD
  const addProduct = (prod) => {
    const newProd = {
      ...prod,
      id: `dw-${Date.now()}`,
      dateAdded: new Date().toISOString().slice(0, 10),
      salesCount: 0,
      rating: 5.0,
      reviewCount: 0,
    };
    setProducts((prev) => [newProd, ...prev]);
    logActivity(`Created product ${newProd.name}`);
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        if (updates.price !== undefined && updates.price !== p.price) {
          setPriceHistory((h) => [
            { id: `ph-${Date.now()}`, productName: p.name, oldPrice: p.price, newPrice: updates.price, date: new Date().toISOString().slice(0, 10), admin: adminUser?.name || 'Admin' },
            ...h,
          ]);
        }
        return { ...p, ...updates };
      })
    );
    logActivity(`Updated product ${id}`);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    logActivity(`Deleted product ${id}`);
  };

  const duplicateProduct = (product) => {
    const copy = {
      ...product,
      id: `dw-${Date.now()}`,
      name: `${product.name} (Copy)`,
      slug: `${product.slug}-copy-${Date.now().toString().slice(-4)}`,
      sku: `${product.sku}-CPY`,
      dateAdded: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [copy, ...prev]);
    logActivity(`Duplicated ${product.name}`);
  };

  // Order Actions
  const addOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
    setNotifications((prev) => [
      {
        id: `not-${Date.now()}`,
        type: 'order',
        title: `New Order ${order.id}`,
        message: `${order.customerName} placed an order for PKR ${(order.total || 0).toLocaleString()}`,
        time: 'Just now',
        read: false,
      },
      ...prev,
    ]);
    logActivity(`New order ${order.id} placed by ${order.customerName}`);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              timeline: [
                ...(o.timeline || []),
                { status: newStatus, time: new Date().toISOString().slice(0, 16).replace('T', ' '), note: `Updated to ${newStatus}` },
              ],
            }
          : o
      )
    );
    logActivity(`Updated order #${orderId} to ${newStatus}`);
  };

  const updateOrderPaymentStatus = (orderId, paymentStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, paymentStatus } : o)));
    logActivity(`Updated payment for #${orderId} to ${paymentStatus}`);
  };

  const updateOrderNotes = (orderId, notes) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, notes } : o)));
  };

  // Messaging
  const sendMessage = (convId, text) => {
    if (!text.trim()) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              unread: 0,
              lastTime: 'Just now',
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'admin', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), read: true },
              ],
            }
          : c
      )
    );
  };

  const markConversationRead = (convId) => {
    setConversations((prev) => prev.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)));
  };

  const togglePinConversation = (convId) => {
    setConversations((prev) => prev.map((c) => (c.id === convId ? { ...c, pinned: !c.pinned } : c)));
  };

  const unreadMessagesCount = conversations.reduce((sum, c) => sum + c.unread, 0);
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        loginAdmin,
        logoutAdmin,
        switchRole,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        categories,
        setCategories,
        orders,
        addOrder,
        updateOrderStatus,
        updateOrderPaymentStatus,
        updateOrderNotes,
        customers,
        setCustomers,
        conversations,
        sendMessage,
        markConversationRead,
        togglePinConversation,
        unreadMessagesCount,
        coupons,
        setCoupons,
        reviews,
        setReviews,
        notifications,
        setNotifications,
        unreadNotificationsCount,
        cmsContent,
        setCmsContent,
        storeSettings,
        setStoreSettings,
        priceHistory,
        activityLogs,
        logActivity,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
