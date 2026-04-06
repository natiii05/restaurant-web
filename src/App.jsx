import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ChefHat, Package, ClipboardList, BarChart3, Users, Zap, Shield, Star,
  ArrowRight, Menu, X, Mail, Phone, MapPin, Sparkles, CheckCircle,
  Bell, AlertTriangle, UtensilsCrossed, TrendingUp, Clock, LogOut,
  Plus, Minus, Trash2, RefreshCw, BookOpen, Coffee
} from "lucide-react";

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const SEED_STOCK = [
  { id: 1,  name: "Salmon Fillet",    qty: 20,   unit: "pcs",    minQty: 5,   cost: 12   },
  { id: 2,  name: "Lemon",            qty: 50,   unit: "pcs",    minQty: 10,  cost: 0.5  },
  { id: 3,  name: "Butter",           qty: 2000, unit: "g",      minQty: 300, cost: 0.01 },
  { id: 4,  name: "Ribeye",           qty: 15,   unit: "pcs",    minQty: 4,   cost: 22   },
  { id: 5,  name: "Garlic",           qty: 200,  unit: "cloves", minQty: 30,  cost: 0.1  },
  { id: 6,  name: "Pizza Dough",      qty: 25,   unit: "pcs",    minQty: 5,   cost: 1.5  },
  { id: 7,  name: "Tomato Sauce",     qty: 5000, unit: "ml",     minQty: 500, cost: 0.005},
  { id: 8,  name: "Mozzarella",       qty: 3000, unit: "g",      minQty: 500, cost: 0.015},
  { id: 9,  name: "Romaine Lettuce",  qty: 4000, unit: "g",      minQty: 600, cost: 0.004},
  { id: 10, name: "Parmesan",         qty: 1500, unit: "g",      minQty: 200, cost: 0.02 },
  { id: 11, name: "Caesar Dressing",  qty: 2000, unit: "ml",     minQty: 200, cost: 0.008},
  { id: 12, name: "Baguette",         qty: 40,   unit: "slices", minQty: 12,  cost: 0.3  },
  { id: 13, name: "Tomatoes",         qty: 30,   unit: "pcs",    minQty: 8,   cost: 0.6  },
  { id: 14, name: "Dark Chocolate",   qty: 1200, unit: "g",      minQty: 200, cost: 0.025},
  { id: 15, name: "Eggs",             qty: 60,   unit: "pcs",    minQty: 12,  cost: 0.4  },
  { id: 16, name: "Mascarpone",       qty: 2000, unit: "g",      minQty: 300, cost: 0.018},
  { id: 17, name: "Espresso",         qty: 3000, unit: "ml",     minQty: 300, cost: 0.006},
  { id: 18, name: "Spaghetti",        qty: 5000, unit: "g",      minQty: 500, cost: 0.003},
  { id: 19, name: "Pancetta",         qty: 1000, unit: "g",      minQty: 150, cost: 0.025},
  { id: 20, name: "Chicken Wings",    qty: 80,   unit: "pcs",    minQty: 12,  cost: 1.8  },
  { id: 21, name: "Hot Sauce",        qty: 2000, unit: "ml",     minQty: 200, cost: 0.005},
];

const SEED_MENU = [
  { id: 1,  name: "Grilled Salmon",      category: "Mains",    price: 24.99, emoji: "🐟", prepTime: 15, ingredients: [{ stockId: 1, qty: 1 }, { stockId: 2, qty: 1 }, { stockId: 3, qty: 30 }] },
  { id: 2,  name: "Ribeye Steak",        category: "Mains",    price: 38.99, emoji: "🥩", prepTime: 20, ingredients: [{ stockId: 4, qty: 1 }, { stockId: 5, qty: 3 }, { stockId: 3, qty: 20 }] },
  { id: 3,  name: "Margherita Pizza",    category: "Mains",    price: 16.99, emoji: "🍕", prepTime: 12, ingredients: [{ stockId: 6, qty: 1 }, { stockId: 7, qty: 100 }, { stockId: 8, qty: 150 }] },
  { id: 4,  name: "Caesar Salad",        category: "Starters", price: 12.99, emoji: "🥗", prepTime: 8,  ingredients: [{ stockId: 9, qty: 200 }, { stockId: 10, qty: 30 }, { stockId: 11, qty: 50 }] },
  { id: 5,  name: "Bruschetta",          category: "Starters", price: 9.99,  emoji: "🍞", prepTime: 6,  ingredients: [{ stockId: 12, qty: 4 }, { stockId: 13, qty: 2 }, { stockId: 5, qty: 2 }] },
  { id: 6,  name: "Chocolate Lava Cake", category: "Desserts", price: 10.99, emoji: "🍫", prepTime: 14, ingredients: [{ stockId: 14, qty: 80 }, { stockId: 15, qty: 2 }, { stockId: 3, qty: 50 }] },
  { id: 7,  name: "Tiramisu",            category: "Desserts", price: 9.99,  emoji: "☕", prepTime: 5,  ingredients: [{ stockId: 16, qty: 100 }, { stockId: 17, qty: 60 }, { stockId: 15, qty: 2 }] },
  { id: 8,  name: "Craft Lager",         category: "Drinks",   price: 6.99,  emoji: "🍺", prepTime: 1,  ingredients: [] },
  { id: 9,  name: "House Red Wine",      category: "Drinks",   price: 8.99,  emoji: "🍷", prepTime: 1,  ingredients: [] },
  { id: 10, name: "Fresh Lemonade",      category: "Drinks",   price: 4.99,  emoji: "🍋", prepTime: 2,  ingredients: [] },
  { id: 11, name: "Pasta Carbonara",     category: "Mains",    price: 18.99, emoji: "🍝", prepTime: 16, ingredients: [{ stockId: 18, qty: 150 }, { stockId: 19, qty: 80 }, { stockId: 15, qty: 2 }] },
  { id: 12, name: "Chicken Wings",       category: "Starters", price: 13.99, emoji: "🍗", prepTime: 18, ingredients: [{ stockId: 20, qty: 6 }, { stockId: 21, qty: 50 }] },
];

const TABLES_SEED = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1, name: `T${i + 1}`, seats: [2,2,4,4,6,2,4,4,6,2,4,8,2,4,6][i],
  status: "free",
  reservation: null,
}));

const ROLES = [
  { id: "manager", label: "Manager",    emoji: "👔", color: "#f59e0b" },
  { id: "server",  label: "Server",     emoji: "🧑‍🍽️", color: "#3b82f6" },
  { id: "kitchen", label: "Kitchen",    emoji: "👨‍🍳", color: "#ef4444" },
  { id: "cashier", label: "Cashier",    emoji: "💳", color: "#10b981" },
  { id: "stock",   label: "Stock Mgr",  emoji: "📦", color: "#8b5cf6" },
];

const ORDER_TYPES = [
  { id: "dine-in",   label: "Dine-in",  emoji: "🪑" },
  { id: "takeaway",  label: "Takeaway", emoji: "🥡" },
  { id: "delivery",  label: "Delivery", emoji: "🚴" },
  { id: "bar",       label: "Bar",      emoji: "🍺" },
];

let _oid = 200;
const nextOid = () => `#${++_oid}`;

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("landing");
  const [role, setRole] = useState(null);

  const [stock, setStock]                 = useState(SEED_STOCK);
  const [menu, setMenu]                   = useState(SEED_MENU);
  const [tables, setTables]               = useState(TABLES_SEED);
  const [orders, setOrders]               = useState([]);
  const [completedOrders, setCompleted]   = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts]               = useState([]);

  const toast = useCallback((msg, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800);
  }, []);

  const pushNotif = useCallback((role, msg, type = "info") => {
    setNotifications(n => [{ id: Date.now() + Math.random(), role, msg, type, time: new Date() }, ...n]);
  }, []);

  const placeOrder = useCallback((data) => {
    const id = nextOid();
    const order = { ...data, id, status: "pending", placedAt: new Date(), updatedAt: new Date() };
    setOrders(o => [order, ...o]);

    const newlyLow = [];
    data.items.forEach(cartItem => {
      const mi = menu.find(m => m.id === cartItem.menuItemId);
      if (!mi) return;
      mi.ingredients.forEach(ing => {
        setStock(s => s.map(si => {
          if (si.id !== ing.stockId) return si;
          const newQty = Math.max(0, si.qty - ing.qty * cartItem.qty);
          if (newQty <= si.minQty && si.qty > si.minQty) newlyLow.push(si.name);
          return { ...si, qty: newQty };
        }));
      });
    });

    const ingredientLines = [];
    data.items.forEach(ci => {
      const mi = menu.find(m => m.id === ci.menuItemId);
      if (!mi) return;
      ingredientLines.push(`  ${ci.emoji} ${ci.qty}× ${ci.name}`);
      mi.ingredients.forEach(ing => {
        const si = stock.find(s => s.id === ing.stockId);
        if (si) ingredientLines.push(`      ↳ ${ing.qty * ci.qty} ${si.unit} ${si.name}`);
      });
    });
    pushNotif("kitchen", `🔔 New order ${id} — ${data.label}\n${ingredientLines.join("\n")}`, "order");

    newlyLow.forEach(name => {
      pushNotif("manager", `⚠️ Low stock alert: ${name} has dropped below minimum`, "warning");
      toast(`⚠️ ${name} is now low stock!`, "warning");
    });

    if (data.type === "dine-in" && data.tableId) {
      setTables(ts => ts.map(t => t.id === data.tableId ? { ...t, status: "occupied" } : t));
    }

    toast(`Order ${id} sent to kitchen 🚀`, "success");
    return order;
  }, [menu, stock, pushNotif, toast]);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders(o => o.map(ord => ord.id === orderId ? { ...ord, status, updatedAt: new Date() } : ord));
    if (status === "ready")  { pushNotif("server", `🔔 Order ${orderId} is ready for pickup!`, "ready"); toast(`Order ${orderId} ready! 🔔`, "warning"); }
    if (status === "served") { toast(`Order ${orderId} served ✓`, "success"); }
  }, [pushNotif, toast]);

  const updateItemStatus = useCallback((orderId, idx, status) => {
    setOrders(o => o.map(ord => {
      if (ord.id !== orderId) return ord;
      const items = ord.items.map((it, i) => i === idx ? { ...it, status } : it);
      const allDone = items.every(it => it.status === "ready");
      return { ...ord, items, status: allDone ? "ready" : "preparing", updatedAt: new Date() };
    }));
  }, []);

  const closeOrder = useCallback((orderId, paymentMethod) => {
    const ord = orders.find(o => o.id === orderId);
    if (!ord) return;
    setCompleted(c => [{ ...ord, status: "paid", paymentMethod, closedAt: new Date() }, ...c]);
    setOrders(o => o.filter(x => x.id !== orderId));
    if (ord.tableId) setTables(ts => ts.map(t => t.id === ord.tableId ? { ...t, status: "dirty" } : t));
    toast(`Order ${orderId} paid via ${paymentMethod} ✓`, "success");
  }, [orders, toast]);

  const restockItem = useCallback((stockId, qty) => {
    setStock(s => s.map(si => si.id === stockId ? { ...si, qty: si.qty + Number(qty) } : si));
    toast(`Stock updated ✓`, "success");
  }, [toast]);

  const addMenuItem = useCallback((item) => {
    setMenu(m => [...m, { ...item, id: Date.now() }]);
    toast(`${item.name} added to menu ✓`, "success");
  }, [toast]);

  const removeMenuItem = useCallback((id) => {
    setMenu(m => m.filter(i => i.id !== id));
    toast("Menu item removed", "info");
  }, [toast]);

  const updateTable = useCallback((tableId, updates) => {
    setTables(ts => ts.map(t => t.id === tableId ? { ...t, ...updates } : t));
  }, []);

  const addItemsToOrder = useCallback((orderId, newItems, extraNotes) => {
    const newlyLow = [];
    newItems.forEach(cartItem => {
      const mi = menu.find(m => m.id === cartItem.menuItemId);
      if (!mi) return;
      mi.ingredients.forEach(ing => {
        setStock(s => s.map(si => {
          if (si.id !== ing.stockId) return si;
          const newQty = Math.max(0, si.qty - ing.qty * cartItem.qty);
          if (newQty <= si.minQty && si.qty > si.minQty) newlyLow.push(si.name);
          return { ...si, qty: newQty };
        }));
      });
    });
    setOrders(o => o.map(ord => {
      if (ord.id !== orderId) return ord;
      const merged = [...ord.items];
      newItems.forEach(ni => {
        const ex = merged.findIndex(x => x.menuItemId === ni.menuItemId);
        if (ex >= 0) merged[ex] = { ...merged[ex], qty: merged[ex].qty + ni.qty };
        else merged.push({ ...ni });
      });
      const addedTotal = newItems.reduce((s, i) => s + i.price * i.qty, 0);
      const combinedNotes = [ord.notes, extraNotes].filter(Boolean).join(" | ");
      return { ...ord, items: merged, total: ord.total + addedTotal, status: ord.status === "ready" ? "preparing" : ord.status, updatedAt: new Date(), notes: combinedNotes };
    }));
    const ingredientLines = [];
    newItems.forEach(ci => {
      const mi = menu.find(m => m.id === ci.menuItemId);
      if (!mi) return;
      ingredientLines.push(`  ${ci.emoji} ${ci.qty}× ${ci.name}`);
      mi.ingredients.forEach(ing => {
        const si = stock.find(s => s.id === ing.stockId);
        if (si) ingredientLines.push(`      ↳ ${ing.qty * ci.qty} ${si.unit} ${si.name}`);
      });
    });
    pushNotif("kitchen", `➕ Items added to order ${orderId}\n${ingredientLines.join("\n")}`, "order");
    newlyLow.forEach(name => {
      pushNotif("manager", `⚠️ Low stock alert: ${name} has dropped below minimum`, "warning");
      toast(`⚠️ ${name} is now low stock!`, "warning");
    });
    toast(`Items added to order ${orderId} 🚀`, "success");
  }, [menu, stock, pushNotif, toast]);

  const removeItemFromOrder = useCallback((orderId, itemIndex) => {
    setOrders(o => o.map(ord => {
      if (ord.id !== orderId) return ord;
      const removedItem = ord.items[itemIndex];
      if (!removedItem) return ord;
      const mi = menu.find(m => m.id === removedItem.menuItemId);
      if (mi) {
        mi.ingredients.forEach(ing => {
          setStock(s => s.map(si => si.id === ing.stockId
            ? { ...si, qty: si.qty + ing.qty * removedItem.qty }
            : si
          ));
        });
      }
      const newItems = ord.items.filter((_, i) => i !== itemIndex);
      const newTotal = newItems.reduce((s, i) => s + i.price * i.qty, 0);
      return { ...ord, items: newItems, total: newTotal, updatedAt: new Date() };
    }));
    pushNotif("kitchen", `🗑️ Item removed from order ${orderId}`, "info");
    toast("Item removed ✓", "info");
  }, [menu, pushNotif, toast]);

  const updateOrderNotes = useCallback((orderId, notes) => {
    setOrders(o => o.map(ord => ord.id === orderId
      ? { ...ord, notes, updatedAt: new Date() }
      : ord
    ));
    toast("Notes updated ✓", "success");
  }, [toast]);

  const myNotifs = notifications.filter(n => n.role === role);
  const unreadCount = myNotifs.length;
  const lowStock = stock.filter(s => s.qty <= s.minQty);

  if (page === "landing") return <Landing onEnterApp={() => setPage("app")} />;
  if (!role) return <RoleSelect onSelect={setRole} lowStockCount={lowStock.length} onBack={() => setPage("landing")} />;

  return (
    <AppShell
      role={role} onRoleChange={() => setRole(null)} onBack={() => { setRole(null); setPage("landing"); }}
      unreadCount={unreadCount} lowStockCount={lowStock.length} orderCount={orders.length}
      toasts={toasts}
    >
      {role === "server"  && <ServerView  menu={menu} orders={orders} tables={tables} stock={stock} onPlaceOrder={placeOrder} onAddItems={addItemsToOrder} onRemoveItem={removeItemFromOrder} onUpdateNotes={updateOrderNotes} onUpdateStatus={updateOrderStatus} onUpdateTable={updateTable} notifications={myNotifs} onClearNotifs={() => setNotifications(n => n.filter(x => x.role !== "server"))} />}
      {role === "kitchen" && <KitchenView orders={orders} onUpdateItem={updateItemStatus} onUpdateOrder={updateOrderStatus} notifications={myNotifs} onClearNotifs={() => setNotifications(n => n.filter(x => x.role !== "kitchen"))} stock={stock} menu={menu} />}
      {role === "cashier" && <CashierView orders={orders} completedOrders={completedOrders} onClose={closeOrder} />}
      {role === "stock"   && <StockView   stock={stock} menu={menu} orders={completedOrders} onRestock={restockItem} onAddMenu={addMenuItem} onRemoveMenu={removeMenuItem} lowStock={lowStock} />}
      {role === "manager" && <ManagerView orders={orders} completedOrders={completedOrders} stock={stock} menu={menu} lowStock={lowStock} tables={tables} onUpdateOrder={updateOrderStatus} onUpdateTable={updateTable} notifications={myNotifs} onClearNotifs={() => setNotifications(n => n.filter(x => x.role !== "manager"))} />}
    </AppShell>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function Landing({ onEnterApp }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [email, setEmail] = useState("");

  const features = [
    { icon: <ClipboardList className="w-6 h-6" />, title: "Real-Time Order Management", desc: "Handle 1000+ orders simultaneously. Servers place orders instantly, kitchen sees them in real-time." },
    { icon: <Package className="w-6 h-6" />, title: "Smart Stock Management", desc: "Ingredients auto-deduct per order. Get low-stock alerts pushed to the manager instantly." },
    { icon: <ChefHat className="w-6 h-6" />, title: "Recipe-Linked Inventory", desc: "Every menu item knows its ingredients. When a dish is ordered, stock deducts automatically." },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Live Analytics", desc: "Order volume, revenue, top dishes, and peak hours — all updating in real time." },
    { icon: <Users className="w-6 h-6" />, title: "Table Booking & Status", desc: "Book tables, see which are free, occupied, reserved, or need cleaning — all on one map." },
    { icon: <Bell className="w-6 h-6" />, title: "Smart Notifications", desc: "Chef gets order + ingredient list on placement. Manager gets low-stock alerts instantly." },
  ];

  const pricing = [
    {
      name: "Free", price: "$0", desc: "All core features — forever free", free: true,
      features: ["Up to 100 orders/day", "3 server accounts", "Real-time order management", "Stock auto-deduction", "Recipe-linked inventory", "Table booking & map", "Chef notifications", "Analytics dashboard", "Mobile app access", "Community support"],
    },
    { name: "Starter", price: "$199", desc: "For small to medium restaurants", features: ["Up to 500 orders/day", "5 server accounts", "Everything in Free", "Email support", "Custom branding"] },
    { name: "Professional", price: "$499", desc: "For high-volume operations", popular: true, features: ["Up to 2000 orders/day", "Unlimited accounts", "Everything in Starter", "Priority 24/7 support", "Advanced analytics", "API access", "Custom integrations"] },
    { name: "Enterprise", price: "Custom", desc: "For chains and large groups", features: ["Unlimited everything", "Multi-location", "Dedicated account manager", "White-label options", "On-premise deployment", "Custom features"] },
  ];

  const faqs = [
    { q: "Is the Free plan really free forever?", a: "Yes. No credit card, no hidden fees. The Free plan includes all core features: real-time orders, stock deduction, recipe-linked inventory, table booking, chef notifications, and analytics. Upgrade only when you need higher limits." },
    { q: "How does ingredient deduction work?", a: "You define each menu item's ingredients when creating it. Every time an order is placed, those ingredients are automatically deducted from stock. If stock drops below the minimum you set, the manager gets an instant alert." },
    { q: "How does the chef notification work?", a: "The moment a server places an order, a notification fires to the kitchen role showing exactly what was ordered — including every ingredient and quantity needed for each dish. No ambiguity, no missed items." },
    { q: "Can we book tables in advance?", a: "Yes. The table booking system lets you mark tables as reserved with a guest name and time, see the full floor map, and waiters can see at a glance which tables are free, occupied, reserved, or need cleaning." },
    { q: "How quickly can we get started?", a: "Instantly. Click 'Launch App', pick your role, and start taking orders. No setup, no installation." },
  ];

  const stats = [
    { value: "10,000+", label: "Orders Daily" },
    { value: "500+",    label: "Restaurants" },
    { value: "99.9%",   label: "Uptime" },
    { value: "30%",     label: "Cost Savings" },
  ];

  const testimonials = [
    { name: "Michael Chen",    role: "Manager, The Grand Bistro",    content: "Stock alerts alone saved us thousands. When the salmon runs low, the manager knows before the kitchen even notices.", rating: 5 },
    { name: "Sarah Martinez",  role: "Head Chef, Culinary Heights",   content: "I see the full ingredient list the moment an order is placed. No more shouting across the pass — everything is right there.", rating: 5 },
    { name: "David Thompson",  role: "Owner, Thompson's Steakhouse",  content: "Table booking integration is seamless. Waiters finally know exactly which tables are free without asking each other.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="w-7 h-7 text-primary" />
            <span className="text-xl font-extrabold tracking-tight">RestaurantOS</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            {["features","pricing","faq"].map(s => (
              <a key={s} href={`#${s}`} className="hover:text-primary capitalize transition-colors">{s}</a>
            ))}
            <Button variant="outline" size="sm">Log In</Button>
            <Button size="sm" onClick={onEnterApp}><Sparkles className="w-4 h-4 mr-1"/>Launch App</Button>
          </div>
          <button className="md:hidden" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X/> : <Menu/>}</button>
        </div>
        {mobileOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 border-t flex flex-col gap-3 text-sm">
            {["features","pricing","faq"].map(s => <a key={s} href={`#${s}`} className="hover:text-primary capitalize">{s}</a>)}
            <Button onClick={onEnterApp}><Sparkles className="w-4 h-4 mr-1"/>Launch App Free</Button>
          </div>
        )}
      </nav>

      <div className="fixed top-[57px] w-full z-40 bg-primary text-primary-foreground text-center py-2 text-xs font-semibold">
        🎉 Free plan — all core features included, no card required.&nbsp;
        <button className="underline" onClick={onEnterApp}>Launch now →</button>
      </div>

      <section className="pt-36 pb-20 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4"><Zap className="w-3 h-3 mr-1"/>Trusted by 500+ Restaurants</Badge>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
              Run Your Restaurant with <span className="text-primary">Zero Chaos</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Real-time orders, auto stock deduction, chef notifications with ingredient lists, table booking, and live analytics — all in one free plan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={onEnterApp}><Sparkles className="mr-2 w-5 h-5"/>Start Free — No Card</Button>
              <Button size="lg" variant="outline">Watch Demo</Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Free forever · Instant access · All roles included</p>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-base">
                  Live Kitchen Feed <Badge variant="destructive" className="text-xs">LIVE</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { label: "Table 4 — Ribeye Steak", ing: "↳ 1× Ribeye, 3 cloves Garlic, 20g Butter", status: "Preparing", color: "bg-amber-500" },
                  { label: "Takeaway — Caesar Salad", ing: "↳ 200g Romaine, 30g Parmesan, 50ml Dressing", status: "Ready", color: "bg-green-500" },
                  { label: "Bar — Craft Lager ×2", ing: "↳ No ingredients needed", status: "Pending", color: "bg-blue-500" },
                ].map((o, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${o.color} animate-pulse`}/>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{o.label}</p>
                      <p className="text-xs text-muted-foreground">{o.ing}</p>
                    </div>
                    <Badge variant="outline" className="text-xs flex-shrink-0">{o.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/40 border-y">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i}><div className="text-4xl font-extrabold text-primary">{s.value}</div><div className="text-sm text-muted-foreground mt-1">{s.label}</div></div>
          ))}
        </div>
      </section>

      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Features</Badge>
            <h2 className="text-4xl font-extrabold mb-3 tracking-tight">Everything Your Restaurant Needs</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From the moment an order is placed to when the bill is paid — every step is covered.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-3">{f.icon}</div>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                </CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{f.desc}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Pricing</Badge>
            <h2 className="text-4xl font-extrabold tracking-tight mb-3">Start Free. Scale When Ready.</h2>
            <p className="text-muted-foreground">All core features on the free plan. No card, no catch.</p>
          </div>
          <div className="max-w-2xl mx-auto mb-8">
            <div className="rounded-2xl border-2 border-primary p-1 bg-gradient-to-br from-primary/10 to-background shadow-xl">
              <div className="rounded-xl bg-background p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-2xl font-extrabold">Free Plan</span>
                      <Badge className="bg-primary text-primary-foreground"><Sparkles className="w-3 h-3 mr-1"/>No Card Required</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">All core features — ready to use immediately</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-5xl font-extrabold text-primary">$0</span>
                    <span className="text-muted-foreground text-sm block">/month forever</span>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 mb-6">
                  {pricing[0].features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0"/>{f}</div>
                  ))}
                </div>
                <Button size="lg" className="w-full" onClick={onEnterApp}>
                  <Sparkles className="mr-2 w-4 h-4"/>Launch App Free — Instant Access<ArrowRight className="ml-2 w-4 h-4"/>
                </Button>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricing.slice(1).map((tier, i) => (
              <Card key={i} className={tier.popular ? "border-primary shadow-lg scale-[1.02]" : ""}>
                {tier.popular && <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-bold rounded-t-lg">Most Popular</div>}
                <CardHeader>
                  <CardTitle>{tier.name}</CardTitle>
                  <CardDescription>{tier.desc}</CardDescription>
                  <div className="mt-2"><span className="text-3xl font-extrabold">{tier.price}</span>{tier.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">{tier.features.map((f, j) => <li key={j} className="flex items-start gap-2 text-sm"><CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"/>{f}</li>)}</ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={tier.popular ? "default" : "outline"}>{tier.price === "Custom" ? "Contact Sales" : "Start Free Trial"}</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Testimonials</Badge>
            <h2 className="text-4xl font-extrabold tracking-tight">Loved by Restaurant Teams</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Avatar><AvatarFallback>{t.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                    <div><CardTitle className="text-sm">{t.name}</CardTitle><CardDescription className="text-xs">{t.role}</CardDescription></div>
                  </div>
                  <div className="flex mt-1">{Array(t.rating).fill(0).map((_, j) => <Star key={j} className="w-3 h-3 fill-primary text-primary"/>)}</div>
                </CardHeader>
                <CardContent><p className="text-sm text-muted-foreground italic">"{t.content}"</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">FAQ</Badge>
            <h2 className="text-4xl font-extrabold tracking-tight">Common Questions</h2>
          </div>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`}>
                <AccordionTrigger className="text-left text-sm font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="py-14 text-center">
              <h2 className="text-4xl font-extrabold mb-3">Ready to Transform Your Restaurant?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">Join 500+ restaurants on RestaurantOS. Start free in seconds.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Input type="email" placeholder="Enter your email" className="max-w-xs bg-background text-foreground" value={email} onChange={e => setEmail(e.target.value)}/>
                <Button size="lg" variant="secondary" onClick={onEnterApp}><Sparkles className="mr-2 w-4 h-4"/>Start Free<ArrowRight className="ml-2 w-4 h-4"/></Button>
              </div>
              <p className="text-xs mt-3 opacity-70">No card · No commitment · Free forever</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="bg-muted/40 border-t py-10 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-bold text-foreground"><ChefHat className="w-5 h-5 text-primary"/>RestaurantOS</div>
          <p>© 2024 RestaurantOS. All rights reserved.</p>
          <div className="flex gap-4">{["Privacy","Terms","Contact"].map(l => <a key={l} href="#" className="hover:text-primary">{l}</a>)}</div>
        </div>
      </footer>
    </div>
  );
}

// ─── ROLE SELECT ──────────────────────────────────────────────────────────────
function RoleSelect({ onSelect, lowStockCount, onBack }) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 gap-8">
      <button onClick={onBack} className="absolute top-4 left-4 text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"><ArrowRight className="w-4 h-4 rotate-180"/>Back to site</button>
      <div className="text-center">
        <div className="flex items-center gap-3 justify-center mb-2">
          <ChefHat className="w-10 h-10 text-primary"/>
          <h1 className="text-3xl font-extrabold tracking-tight">RestaurantOS</h1>
        </div>
        <Badge variant="secondary" className="mb-1"><Sparkles className="w-3 h-3 mr-1"/>Free Plan — Full Access</Badge>
        <p className="text-muted-foreground text-sm mt-2">Select your role to enter the dashboard</p>
      </div>
      <div className="flex flex-wrap gap-4 justify-center max-w-xl">
        {ROLES.map(r => (
          <button key={r.id} onClick={() => onSelect(r.id)}
            className="flex flex-col items-center gap-2 bg-card border-2 rounded-2xl px-8 py-6 hover:shadow-md transition-all cursor-pointer relative group"
            style={{ borderColor: r.color + "66" }}>
            <span className="text-4xl">{r.emoji}</span>
            <span className="font-bold text-sm" style={{ color: r.color }}>{r.label}</span>
            {r.id === "stock" && lowStockCount > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground">{lowStockCount}</Badge>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
function AppShell({ role, onRoleChange, onBack, unreadCount, lowStockCount, orderCount, toasts, children }) {
  const r = ROLES.find(x => x.id === role);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 max-w-xs">
        {toasts.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded-xl text-sm font-medium shadow-lg border-l-4 bg-card ${t.type === "success" ? "border-green-500" : t.type === "warning" ? "border-amber-500" : t.type === "error" ? "border-red-500" : "border-blue-500"}`}>
            {t.msg}
          </div>
        ))}
      </div>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat className="w-6 h-6 text-primary"/>
            <span className="font-extrabold tracking-tight">RestaurantOS</span>
            <Badge style={{ background: r.color + "22", color: r.color, border: `1px solid ${r.color}44` }}>
              {r.emoji} {r.label}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            {orderCount > 0 && <Badge variant="secondary"><Bell className="w-3 h-3 mr-1"/>{orderCount} active</Badge>}
            {unreadCount > 0 && <Badge className="bg-amber-500/20 text-amber-600 border-amber-500/30"><Bell className="w-3 h-3 mr-1"/>{unreadCount} alerts</Badge>}
            {lowStockCount > 0 && <Badge className="bg-red-500/20 text-red-500 border-red-500/30"><AlertTriangle className="w-3 h-3 mr-1"/>{lowStockCount} low</Badge>}
            <Button variant="ghost" size="sm" onClick={() => onRoleChange(null)}><RefreshCw className="w-4 h-4 mr-1"/>Switch</Button>
            <Button variant="ghost" size="sm" onClick={onBack}><LogOut className="w-4 h-4"/></Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6 max-w-7xl">{children}</main>
    </div>
  );
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function OrderCard({ order, children }) {
  const elapsed = Math.floor((Date.now() - new Date(order.placedAt)) / 60000);
  return (
    <Card className={order.status === "ready" ? "border-green-500/40" : order.status === "preparing" ? "border-amber-500/30" : ""}>
      <CardContent className="pt-4 space-y-3">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono font-extrabold">{order.id}</span>
            <span className="text-muted-foreground text-sm">{order.label}</span>
            <Badge variant="outline" className="text-xs capitalize">{order.type}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={order.status}/>
            <span className="text-xs text-muted-foreground">{elapsed}m ago</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {order.items.map((it,i) => (
            <span key={i} className="text-xs bg-muted rounded-lg px-2 py-1">{it.emoji} {it.qty}× {it.name}</span>
          ))}
        </div>
        {order.notes && <p className="text-xs text-muted-foreground">📝 {order.notes}</p>}
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-primary">${order.total.toFixed(2)}</span>
          <div>{children}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function NotifRow({ notif }) {
  const bg = notif.type === "warning" ? "border-amber-500/30 bg-amber-500/5" : notif.type === "order" ? "border-blue-500/30 bg-blue-500/5" : "border-border";
  return (
    <div className={`rounded-xl border p-3 ${bg}`}>
      <p className="text-xs font-mono whitespace-pre-line">{notif.msg}</p>
      <p className="text-[10px] text-muted-foreground mt-1">{new Date(notif.time).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = { pending:"bg-blue-500/20 text-blue-600", preparing:"bg-amber-500/20 text-amber-600", ready:"bg-green-500/20 text-green-600", served:"bg-slate-500/20 text-slate-600", paid:"bg-purple-500/20 text-purple-600" };
  return <Badge variant="outline" className={`capitalize text-xs ${map[status]||""}`}>{status}</Badge>;
}

function StatBadge({ label, value, color }) {
  return <Badge variant={color}><span className="font-bold mr-1">{value}</span>{label}</Badge>;
}

function StatCard({ label, value, color }) {
  return (
    <Card>
      <CardContent className="pt-4 pb-3">
        <p className={`text-2xl font-extrabold ${color}`}>{value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </CardContent>
    </Card>
  );
}

// ─── SERVER VIEW ──────────────────────────────────────────────────────────────
function ServerView({ menu, orders, tables, stock, onPlaceOrder, onAddItems, onRemoveItem, onUpdateNotes, onUpdateStatus, onUpdateTable, notifications, onClearNotifs }) {
  const [tab, setTab]               = useState("tables");
  const [orderType, setOrderType]   = useState("dine-in");
  const [selectedTable, setSelectedTable] = useState(null);
  const [addToOrderId, setAddToOrderId]   = useState(null);
  const [customerName, setCustomerName]   = useState("");
  const [cart, setCart]             = useState([]);
  const [catFilter, setCatFilter]   = useState("All");
  const [orderNotes, setOrderNotes] = useState("");
  const [bookingModal, setBookingModal] = useState(null);
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [editNotesText, setEditNotesText]   = useState("");

  const categories = ["All", ...Array.from(new Set(menu.map(m => m.category)))];
  const filtered   = catFilter === "All" ? menu : menu.filter(m => m.category === catFilter);
  const cartTotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const myOrders   = orders.filter(o => ["pending","preparing","ready","served"].includes(o.status));

  const addToCart = item => setCart(c => {
    const ex = c.find(x => x.menuItemId === item.id);
    if (ex) return c.map(x => x.menuItemId === item.id ? { ...x, qty: x.qty + 1 } : x);
    return [...c, { menuItemId: item.id, name: item.name, price: item.price, qty: 1, emoji: item.emoji, seat: "" }];
  });
  const setQty  = (id, qty) => qty <= 0 ? setCart(c => c.filter(x => x.menuItemId !== id)) : setCart(c => c.map(x => x.menuItemId === id ? { ...x, qty } : x));
  const setSeat = (id, seat) => setCart(c => c.map(x => x.menuItemId === id ? { ...x, seat } : x));

  const startAddToOrder = (orderId, tableId) => {
    setAddToOrderId(orderId);
    setSelectedTable(tableId);
    setOrderType("dine-in");
    setCart([]);
    setOrderNotes("");
    setTab("order");
    setBookingModal(null);
  };

  const cancelAddMode = () => {
    setAddToOrderId(null);
    setSelectedTable(null);
    setCart([]);
    setOrderNotes("");
  };

  const submitOrder = () => {
    if (!cart.length) return;
    if (addToOrderId) {
      onAddItems(addToOrderId, cart, orderNotes);
      setCart([]); setOrderNotes(""); setAddToOrderId(null); setSelectedTable(null);
      return;
    }
    if (orderType === "dine-in" && !selectedTable) return;
    const label = orderType === "dine-in" ? `Table ${selectedTable}` : orderType === "bar" ? "Bar" : `${orderType} — ${customerName || "Guest"}`;
    onPlaceOrder({ type: orderType, label, tableId: orderType === "dine-in" ? selectedTable : null, customerName, items: cart, notes: orderNotes, total: cartTotal });
    setCart([]); setOrderNotes(""); setCustomerName("");
  };

  const ORDER_TYPES = [
    { id: "dine-in",   label: "Dine-in",  emoji: "🪑" },
    { id: "takeaway",  label: "Takeaway", emoji: "🥡" },
    { id: "delivery",  label: "Delivery", emoji: "🚴" },
    { id: "bar",       label: "Bar",      emoji: "🍺" },
  ];

  return (
    <Tabs value={tab} onValueChange={setTab}>
      <div className="flex items-center justify-between mb-4">
        <TabsList>
          <TabsTrigger value="tables">🗺️ Floor Map</TabsTrigger>
          <TabsTrigger value="order">📋 New Order</TabsTrigger>
          <TabsTrigger value="track">🔔 My Orders ({myOrders.length})</TabsTrigger>
          {notifications.length > 0 && <TabsTrigger value="notifs"><Bell className="w-3 h-3 mr-1 text-amber-500"/>{notifications.length}</TabsTrigger>}
        </TabsList>
      </div>

      <TabsContent value="tables">
        <div className="mb-4 flex flex-wrap gap-3 text-xs font-semibold">
          {[["free","bg-green-500/20 text-green-600 border-green-500/30","Free"],["occupied","bg-red-500/20 text-red-600 border-red-500/30","Occupied"],["reserved","bg-amber-500/20 text-amber-600 border-amber-500/30","Reserved"],["dirty","bg-slate-500/20 text-slate-500 border-slate-500/30","Needs Cleaning"]].map(([s,cls,l]) => (
            <Badge key={s} variant="outline" className={cls}><span className="w-2 h-2 rounded-full mr-1.5 inline-block" style={{ background: "currentColor" }}/>{l}</Badge>
          ))}
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {tables.map(t => {
            const activeOrder = orders.find(o => o.tableId === t.id && o.status !== "paid");
            const cls = t.status === "free" ? "border-green-500/40 bg-green-500/5 hover:bg-green-500/10" : t.status === "occupied" ? "border-red-500/40 bg-red-500/5" : t.status === "reserved" ? "border-amber-500/40 bg-amber-500/5" : "border-slate-500/40 bg-slate-500/5";
            return (
              <div key={t.id} className={`relative rounded-xl border-2 p-3 cursor-pointer transition-all ${cls}`} onClick={() => setBookingModal(t.id)}>
                <div className="font-extrabold text-lg">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.seats} seats</div>
                {t.status === "reserved" && t.reservation && <div className="text-xs font-semibold mt-1 truncate">{t.reservation.name}</div>}
                {activeOrder && <div className="text-xs text-red-500 font-semibold mt-1">Order {activeOrder.id}</div>}
                <Badge variant="outline" className={`mt-2 text-[10px] capitalize ${cls}`}>{t.status}</Badge>
              </div>
            );
          })}
        </div>
        {bookingModal && (() => {
          const bTable = tables.find(t => t.id === bookingModal);
          const bActiveOrder = orders.find(o => o.tableId === bookingModal && o.status !== "paid");
          return (
            <TableBookingModal
              table={bTable}
              activeOrder={bActiveOrder}
              onClose={() => setBookingModal(null)}
              onUpdate={(updates) => { onUpdateTable(bookingModal, updates); setBookingModal(null); }}
              onStartOrder={() => { setSelectedTable(bookingModal); setOrderType("dine-in"); setAddToOrderId(null); setCart([]); setTab("order"); setBookingModal(null); }}
              onAddToOrder={() => bActiveOrder && startAddToOrder(bActiveOrder.id, bookingModal)}
            />
          );
        })()}
      </TabsContent>

      <TabsContent value="order">
        <div className="grid lg:grid-cols-[1fr_340px] gap-4">
          <div className="space-y-4">
            {addToOrderId ? (
              <div className="flex items-center justify-between p-3 rounded-xl border-2 border-primary bg-primary/5">
                <div>
                  <p className="text-sm font-bold text-primary">➕ Adding items to order {addToOrderId}</p>
                  <p className="text-xs text-muted-foreground">Table {selectedTable} — select items below to append to this order</p>
                </div>
                <Button size="sm" variant="outline" onClick={cancelAddMode}>✕ Cancel</Button>
              </div>
            ) : (
              <div className="flex gap-2 flex-wrap">
                {ORDER_TYPES.map(ot => (
                  <Button key={ot.id} size="sm" variant={orderType === ot.id ? "default" : "outline"} onClick={() => setOrderType(ot.id)}>
                    {ot.emoji} {ot.label}
                  </Button>
                ))}
              </div>
            )}

            {!addToOrderId && orderType === "dine-in" && (
              <div>
                <p className="text-sm font-semibold mb-2 text-muted-foreground">Select a table</p>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {tables.map(t => (
                    <button key={t.id} onClick={() => setSelectedTable(t.id)}
                      className={`rounded-lg border-2 p-2 text-xs font-bold transition-all ${selectedTable === t.id ? "border-primary bg-primary/10" : t.status === "occupied" ? "border-red-500/40 opacity-50 cursor-not-allowed" : "border-border hover:border-primary/50"}`}
                      disabled={t.status === "occupied"}>
                      {t.name}<br/><span className="font-normal opacity-70">{t.status}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {(orderType === "takeaway" || orderType === "delivery") && (
              <Input placeholder="Customer name / phone" value={customerName} onChange={e => setCustomerName(e.target.value)}/>
            )}

            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <Button key={c} size="sm" variant={catFilter === c ? "secondary" : "ghost"} onClick={() => setCatFilter(c)}>{c}</Button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map(item => (
                <button key={item.id} onClick={() => addToCart(item)}
                  className="bg-card border rounded-xl p-3 flex flex-col items-center gap-1 hover:border-primary/50 hover:shadow-sm transition-all text-left cursor-pointer">
                  <span className="text-3xl">{item.emoji}</span>
                  <span className="text-xs font-semibold text-center leading-tight">{item.name}</span>
                  <span className="text-sm font-extrabold text-primary">${item.price.toFixed(2)}</span>
                  <span className="text-[10px] text-muted-foreground">⏱ {item.prepTime}m</span>
                </button>
              ))}
            </div>
          </div>

          <Card className="h-fit sticky top-20">
            <CardHeader className="pb-2"><CardTitle className="text-base">🛒 Order</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {cart.length === 0 ? <p className="text-sm text-muted-foreground text-center py-6">Tap menu items to add</p> : (
                <>
                  {cart.map(item => (
                    <div key={item.menuItemId} className="flex items-center gap-2 py-2 border-b last:border-0">
                      <span className="text-xl">{item.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{item.name}</p>
                        <p className="text-xs text-primary font-bold">${(item.price * item.qty).toFixed(2)}</p>
                      </div>
                      <select
                        className="text-xs border rounded px-1 py-0.5 bg-background w-14"
                        value={item.seat || ""}
                        onChange={e => setSeat(item.menuItemId, e.target.value)}
                        title="Assign to seat">
                        <option value="">seat</option>
                        {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>#{s}</option>)}
                      </select>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon" className="w-6 h-6" onClick={() => setQty(item.menuItemId, item.qty - 1)}><Minus className="w-3 h-3"/></Button>
                        <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                        <Button variant="outline" size="icon" className="w-6 h-6" onClick={() => setQty(item.menuItemId, item.qty + 1)}><Plus className="w-3 h-3"/></Button>
                      </div>
                    </div>
                  ))}
                  <textarea className="w-full text-xs rounded-lg border bg-muted p-2 resize-none" rows={2} placeholder="Order notes..." value={orderNotes} onChange={e => setOrderNotes(e.target.value)}/>
                  <div className="flex items-center justify-between font-extrabold text-base pt-1">
                    <span>Total</span><span className="text-primary">${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button className="w-full" onClick={submitOrder} disabled={!addToOrderId && orderType === "dine-in" && !selectedTable}>
                    {addToOrderId ? "➕ Add to Existing Order" : "🚀 Send to Kitchen"}
                  </Button>
                  {!addToOrderId && orderType === "dine-in" && !selectedTable && <p className="text-xs text-destructive text-center">Select a table first</p>}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="track">
        <div className="space-y-3">
          {myOrders.length === 0 && <p className="text-muted-foreground text-center py-12">No active orders</p>}
          {myOrders.map(ord => {
            const bySeat = ord.items.reduce((acc, it) => {
              const key = it.seat ? `Seat #${it.seat}` : "Unassigned";
              if (!acc[key]) acc[key] = [];
              acc[key].push(it);
              return acc;
            }, {});
            const isEditingNotes = editingNotesId === ord.id;
            const hasSeatInfo = ord.items.some(it => it.seat);
            return (
              <Card key={ord.id} className={`${ord.status === "ready" ? "border-green-500/40 bg-green-500/5" : ord.status === "preparing" ? "border-amber-500/30" : ""}`}>
                <CardContent className="pt-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-extrabold">{ord.id}</span>
                      <span className="text-muted-foreground text-sm">{ord.label}</span>
                      <Badge variant="outline" className="text-xs capitalize">{ord.type}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={ord.status}/>
                      <span className="text-xs text-muted-foreground">{Math.floor((Date.now()-new Date(ord.placedAt))/60000)}m ago</span>
                    </div>
                  </div>

                  {/* Items — grouped by seat if any assigned */}
                  {hasSeatInfo ? (
                    <div className="space-y-3">
                      {Object.entries(bySeat).map(([seatKey, items]) => (
                        <div key={seatKey} className="rounded-lg border bg-muted/40 overflow-hidden">
                          <div className="bg-muted px-3 py-1.5 text-xs font-bold text-muted-foreground flex items-center gap-1">
                            {seatKey === "Unassigned" ? "🪑 No seat assigned" : `🪑 ${seatKey}`}
                          </div>
                          {items.map((it, globalIdx) => {
                            const realIdx = ord.items.findIndex((x, i) => x === it);
                            return (
                              <div key={realIdx} className="flex items-center justify-between px-3 py-2 border-t first:border-t-0">
                                <span className="text-sm">{it.emoji} <span className="font-semibold">{it.qty}×</span> {it.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-primary font-bold">${(it.price*it.qty).toFixed(2)}</span>
                                  {["pending","preparing"].includes(ord.status) && (
                                    <Button size="icon" variant="ghost" className="w-6 h-6 text-destructive hover:text-destructive" onClick={() => onRemoveItem(ord.id, realIdx)}>
                                      <Trash2 className="w-3 h-3"/>
                                    </Button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between py-1.5 border-b last:border-0">
                          <span className="text-sm">{it.emoji} <span className="font-semibold">{it.qty}×</span> {it.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-primary font-bold">${(it.price*it.qty).toFixed(2)}</span>
                            {["pending","preparing"].includes(ord.status) && (
                              <Button size="icon" variant="ghost" className="w-6 h-6 text-destructive hover:text-destructive" onClick={() => onRemoveItem(ord.id, idx)}>
                                <Trash2 className="w-3 h-3"/>
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Notes section */}
                  <div className="rounded-lg bg-muted/50 px-3 py-2">
                    {isEditingNotes ? (
                      <div className="space-y-2">
                        <textarea
                          className="w-full text-xs rounded border bg-background p-2 resize-none"
                          rows={2}
                          placeholder="Order notes / special requests..."
                          value={editNotesText}
                          onChange={e => setEditNotesText(e.target.value)}
                        />
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1" onClick={() => { onUpdateNotes(ord.id, editNotesText); setEditingNotesId(null); }}>
                            Save Notes
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingNotesId(null)}>Cancel</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-muted-foreground flex-1">
                          {ord.notes ? `📝 ${ord.notes}` : <span className="italic opacity-60">No notes</span>}
                        </p>
                        <Button size="sm" variant="ghost" className="text-xs h-6 px-2"
                          onClick={() => { setEditingNotesId(ord.id); setEditNotesText(ord.notes || ""); }}>
                          ✏️ {ord.notes ? "Edit" : "Add note"}
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Total + action */}
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-primary">${ord.total.toFixed(2)}</span>
                    {ord.status === "ready" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => onUpdateStatus(ord.id, "served")}>
                        <CheckCircle className="w-4 h-4 mr-1"/>Mark Served
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </TabsContent>

      <TabsContent value="notifs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Alerts for You</h3>
          <Button size="sm" variant="ghost" onClick={onClearNotifs}>Clear all</Button>
        </div>
        <div className="space-y-2">
          {notifications.map(n => <NotifRow key={n.id} notif={n}/>)}
        </div>
      </TabsContent>
    </Tabs>
  );
}

function TableBookingModal({ table, activeOrder, onClose, onUpdate, onStartOrder, onAddToOrder }) {
  const [name, setName]   = useState(table.reservation?.name  || "");
  const [time, setTime]   = useState(table.reservation?.time  || "");
  const [guests, setGuests] = useState(table.reservation?.guests || "");

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <Card className="w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {table.name} — {table.seats} seats
            <Button size="icon" variant="ghost" onClick={onClose}><X className="w-4 h-4"/></Button>
          </CardTitle>
          <CardDescription>Status: <span className="capitalize font-semibold">{table.status}</span></CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[["free","✅ Free"],["occupied","🔴 Occupied"],["reserved","📅 Reserved"],["dirty","🧹 Dirty"]].map(([s,l]) => (
              <Button key={s} size="sm" variant={table.status === s ? "default" : "outline"} onClick={() => onUpdate({ status: s })}>{l}</Button>
            ))}
          </div>
          <div className="border-t pt-3">
            <p className="text-sm font-semibold mb-2">Reservation Details</p>
            <Input className="mb-2" placeholder="Guest name" value={name} onChange={e => setName(e.target.value)}/>
            <Input className="mb-2" placeholder="Time (e.g. 7:30 PM)" value={time} onChange={e => setTime(e.target.value)}/>
            <Input placeholder="Number of guests" value={guests} onChange={e => setGuests(e.target.value)}/>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          {table.status === "occupied" && activeOrder ? (
            <>
              <div className="w-full text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
                🟠 Active order <span className="font-mono font-bold">{activeOrder.id}</span> — ${activeOrder.total.toFixed(2)} · {activeOrder.status}
              </div>
              <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={onAddToOrder}>
                <Plus className="w-4 h-4 mr-1"/>Add More Items to This Order
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" className="w-full" onClick={() => onUpdate({ status: "reserved", reservation: { name, time, guests } })}>
                <BookOpen className="w-4 h-4 mr-1"/>Save Reservation
              </Button>
              {table.status === "free" && (
                <Button className="w-full" onClick={onStartOrder}>
                  <ClipboardList className="w-4 h-4 mr-1"/>Start Order
                </Button>
              )}
            </>
          )}
          {table.status !== "occupied" && (
            <Button variant="outline" className="w-full" onClick={() => onUpdate({ status: "reserved", reservation: { name, time, guests } })}>
              <BookOpen className="w-4 h-4 mr-1"/>Save Reservation
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

// ─── KITCHEN VIEW ─────────────────────────────────────────────────────────────
function KitchenView({ orders, onUpdateItem, onUpdateOrder, notifications, onClearNotifs, stock, menu }) {
  const queue  = orders.filter(o => ["pending","preparing"].includes(o.status)).sort((a,b) => a.placedAt - b.placedAt);
  const ready  = orders.filter(o => o.status === "ready");

  return (
    <Tabs defaultValue="queue">
      <div className="flex items-center justify-between mb-4">
        <TabsList>
          <TabsTrigger value="queue">🔥 Queue ({queue.length})</TabsTrigger>
          <TabsTrigger value="ready">✅ Ready ({ready.length})</TabsTrigger>
          {notifications.length > 0 && <TabsTrigger value="notifs"><Bell className="w-3 h-3 mr-1 text-amber-500 animate-pulse"/>{notifications.length} new</TabsTrigger>}
        </TabsList>
        <div className="flex gap-3">
          <StatBadge label="Queue" value={queue.length} color="destructive"/>
          <StatBadge label="Ready" value={ready.length} color="default"/>
        </div>
      </div>

      <TabsContent value="queue">
        {queue.length === 0 && <p className="text-center text-muted-foreground py-16 text-lg">Queue clear — great work! 🎉</p>}
        <div className="grid md:grid-cols-2 gap-4">
          {queue.map(ord => <KitchenTicket key={ord.id} order={ord} onUpdateItem={onUpdateItem} onUpdateOrder={onUpdateOrder} stock={stock} menu={menu}/>)}
        </div>
      </TabsContent>

      <TabsContent value="ready">
        {ready.length === 0 && <p className="text-center text-muted-foreground py-16">Nothing ready yet</p>}
        <div className="grid md:grid-cols-2 gap-4">
          {ready.map(ord => (
            <Card key={ord.id} className="border-green-500/40 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between">
                  <span>{ord.id} — {ord.label}</span>
                  <Badge className="bg-green-600">READY</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {ord.items.map((it,i) => <p key={i} className="text-sm">{it.emoji} {it.qty}× {it.name}</p>)}
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="notifs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Incoming Orders & Alerts</h3>
          <Button size="sm" variant="ghost" onClick={onClearNotifs}>Clear all</Button>
        </div>
        <div className="space-y-2">
          {notifications.map(n => <NotifRow key={n.id} notif={n}/>)}
        </div>
      </TabsContent>
    </Tabs>
  );
}

function KitchenTicket({ order, onUpdateItem, onUpdateOrder, stock, menu }) {
  const elapsed = Math.floor((Date.now() - new Date(order.placedAt)) / 60000);
  const urgent  = elapsed >= 15;
  const [showIngredients, setShowIngredients] = useState(false);

  return (
    <Card className={`${urgent ? "border-red-500/60 bg-red-500/5" : "border-amber-500/30"}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span>{order.id}</span>
            <span className="font-normal text-muted-foreground">{order.label}</span>
            {order.type !== "dine-in" && <Badge variant="outline">{order.type}</Badge>}
          </div>
          <span className={`text-xs font-bold ${urgent ? "text-red-500" : "text-amber-500"}`}>{elapsed}m ago</span>
        </CardTitle>
        {order.notes && <p className="text-xs text-muted-foreground">📝 {order.notes}</p>}
      </CardHeader>
      <CardContent className="space-y-2">
        {order.items.map((item, i) => {
          const mi = menu.find(m => m.id === item.menuItemId);
          return (
            <div key={i} className="rounded-lg bg-muted p-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{item.emoji} {item.qty}× {item.name}</span>
                <div className="flex gap-1">
                  {["pending","preparing","ready"].map(s => (
                    <Button key={s} size="sm" variant={item.status === s ? "default" : "outline"} className="text-[10px] h-6 px-2"
                      onClick={() => onUpdateItem(order.id, i, s)}>{s}</Button>
                  ))}
                </div>
              </div>
              {showIngredients && mi && mi.ingredients.length > 0 && (
                <div className="mt-2 pl-2 border-l-2 border-primary/30 space-y-0.5">
                  {mi.ingredients.map((ing,j) => {
                    const si = stock.find(s => s.id === ing.stockId);
                    return si ? <p key={j} className="text-[11px] text-muted-foreground">↳ {ing.qty * item.qty} {si.unit} {si.name}</p> : null;
                  })}
                </div>
              )}
            </div>
          );
        })}

        <Button size="sm" variant="ghost" className="w-full text-xs" onClick={() => setShowIngredients(v => !v)}>
          {showIngredients ? "Hide" : "Show"} ingredient breakdown
        </Button>

        {order.status === "pending" && (
          <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-700" onClick={() => onUpdateOrder(order.id, "preparing")}>
            🔥 Start Cooking
          </Button>
        )}
        {order.status === "preparing" && order.items.every(i => i.status === "ready") && (
          <Button size="sm" className="w-full bg-green-600 hover:bg-green-700" onClick={() => onUpdateOrder(order.id, "ready")}>
            ✅ Mark All Ready
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

// ─── CASHIER VIEW ─────────────────────────────────────────────────────────────
function CashierView({ orders, completedOrders, onClose }) {
  const [selected, setSelected] = useState(null);
  const [method, setMethod]     = useState("card");

  const today = new Date().toDateString();
  const todayRevenue = completedOrders.filter(o => new Date(o.closedAt).toDateString() === today).reduce((s,o) => s + o.total * 1.1, 0);
  const ord = selected ? orders.find(o => o.id === selected) : null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Today's Revenue" value={`$${todayRevenue.toFixed(2)}`} color="text-green-500"/>
        <StatCard label="Active Orders" value={orders.length} color="text-amber-500"/>
        <StatCard label="Transactions" value={completedOrders.length} color="text-blue-500"/>
      </div>

      <Tabs defaultValue="active">
        <TabsList><TabsTrigger value="active">Active ({orders.length})</TabsTrigger><TabsTrigger value="history">History ({completedOrders.length})</TabsTrigger></TabsList>

        <TabsContent value="active">
          <div className="grid lg:grid-cols-[1fr_320px] gap-4 mt-4">
            <div className="space-y-2">
              {orders.length === 0 && <p className="text-center text-muted-foreground py-12">No active orders</p>}
              {orders.map(o => (
                <div key={o.id} onClick={() => setSelected(o.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${selected === o.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm">{o.id}</span>
                    <span className="text-sm">{o.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={o.status}/>
                    <span className="font-extrabold text-primary">${o.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <Card className="h-fit sticky top-20">
              <CardHeader className="pb-2"><CardTitle className="text-base">Receipt</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {!ord ? <p className="text-sm text-muted-foreground text-center py-4">Select an order to bill</p> : (
                  <>
                    <p className="text-xs text-muted-foreground">{ord.label} · {ord.type}</p>
                    {ord.items.map((it,i) => (
                      <div key={i} className="flex justify-between text-sm"><span>{it.emoji} {it.qty}× {it.name}</span><span>${(it.price*it.qty).toFixed(2)}</span></div>
                    ))}
                    <div className="border-t pt-2 space-y-1">
                      <div className="flex justify-between text-sm text-muted-foreground"><span>Subtotal</span><span>${ord.total.toFixed(2)}</span></div>
                      <div className="flex justify-between text-sm text-muted-foreground"><span>Tax (10%)</span><span>${(ord.total*0.1).toFixed(2)}</span></div>
                      <div className="flex justify-between font-extrabold text-base"><span>Grand Total</span><span className="text-primary">${(ord.total*1.1).toFixed(2)}</span></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {[["card","💳"],["cash","💵"],["mobile","📱"]].map(([m,l]) => (
                        <Button key={m} size="sm" variant={method===m?"default":"outline"} onClick={() => setMethod(m)}>{l} {m}</Button>
                      ))}
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => { onClose(ord.id, method); setSelected(null); }}>
                      <CheckCircle className="w-4 h-4 mr-1"/>Confirm Payment
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="space-y-2 mt-4">
            {completedOrders.length === 0 && <p className="text-center text-muted-foreground py-12">No completed orders</p>}
            {completedOrders.map(o => (
              <div key={o.id} className="flex items-center justify-between p-3 rounded-xl border">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-mono font-bold">{o.id}</span>
                  <span className="text-muted-foreground">{o.label}</span>
                  <Badge variant="outline">{o.type}</Badge>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">{o.paymentMethod}</span>
                  <span className="font-extrabold text-green-600">${(o.total*1.1).toFixed(2)}</span>
                  <span className="text-xs text-muted-foreground">{new Date(o.closedAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── STOCK VIEW ───────────────────────────────────────────────────────────────
function StockView({ stock, menu, orders, onRestock, onAddMenu, onRemoveMenu, lowStock }) {
  const [restockQtys, setRestockQtys]     = useState({});
  const [showAddMenu, setShowAddMenu]     = useState(false);
  const [newItem, setNewItem]             = useState({ name:"", category:"Mains", price:"", emoji:"🍽️", prepTime:10, ingredients:[] });
  const [ingredientRows, setIngredientRows] = useState([]);
  const [catFilter, setCatFilter]         = useState("All");

  const doRestock = (id) => {
    const qty = parseFloat(restockQtys[id] || 0);
    if (qty > 0) { onRestock(id, qty); setRestockQtys(q => ({ ...q, [id]: "" })); }
  };

  const addIngRow   = () => setIngredientRows(r => [...r, { stockId: stock[0]?.id || 1, qty: 1 }]);
  const removeIngRow = i => setIngredientRows(r => r.filter((_,j) => j !== i));
  const updateIngRow = (i, field, val) => setIngredientRows(r => r.map((row,j) => j === i ? { ...row, [field]: val } : row));

  const submitMenu = () => {
    if (!newItem.name || !newItem.price) return;
    onAddMenu({ ...newItem, price: parseFloat(newItem.price), ingredients: ingredientRows.map(r => ({ stockId: Number(r.stockId), qty: Number(r.qty) })) });
    setShowAddMenu(false);
    setNewItem({ name:"", category:"Mains", price:"", emoji:"🍽️", prepTime:10, ingredients:[] });
    setIngredientRows([]);
  };

  const categories = ["All", ...Array.from(new Set(menu.map(m => m.category)))];
  const filteredMenu = catFilter === "All" ? menu : menu.filter(m => m.category === catFilter);
  const okStock = stock.filter(s => s.qty > s.minQty);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Total Items" value={stock.length} color="text-purple-500"/>
        <StatCard label="Low Stock" value={lowStock.length} color="text-red-500"/>
        <StatCard label="Menu Items" value={menu.length} color="text-blue-500"/>
      </div>

      <Tabs defaultValue="inventory">
        <TabsList>
          <TabsTrigger value="inventory">📦 Inventory {lowStock.length > 0 && <Badge className="ml-1 bg-red-500 text-white text-[10px] px-1.5">{lowStock.length}</Badge>}</TabsTrigger>
          <TabsTrigger value="menu">🍽️ Menu Management</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="mt-4 space-y-2">
          {lowStock.length > 0 && (
            <>
              <div className="flex items-center gap-2 mb-2"><AlertTriangle className="w-4 h-4 text-red-500"/><span className="text-sm font-bold text-red-500">Needs Restocking</span></div>
              {lowStock.map(s => <StockRow key={s.id} item={s} qty={restockQtys[s.id]||""} onChange={v => setRestockQtys(q=>({...q,[s.id]:v}))} onRestock={() => doRestock(s.id)} low/>)}
              <div className="border-t my-4"/>
            </>
          )}
          <p className="text-sm text-muted-foreground font-semibold">In Stock</p>
          {okStock.map(s => <StockRow key={s.id} item={s} qty={restockQtys[s.id]||""} onChange={v => setRestockQtys(q=>({...q,[s.id]:v}))} onRestock={() => doRestock(s.id)}/>)}
        </TabsContent>

        <TabsContent value="menu" className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => <Button key={c} size="sm" variant={catFilter===c?"secondary":"ghost"} onClick={() => setCatFilter(c)}>{c}</Button>)}
            </div>
            <Button size="sm" onClick={() => setShowAddMenu(v=>!v)}>{showAddMenu ? <><X className="w-4 h-4 mr-1"/>Cancel</> : <><Plus className="w-4 h-4 mr-1"/>Add Item</>}</Button>
          </div>

          {showAddMenu && (
            <Card className="border-primary/30">
              <CardHeader className="pb-2"><CardTitle className="text-sm">New Menu Item</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Dish name" value={newItem.name} onChange={e => setNewItem(x=>({...x,name:e.target.value}))}/>
                  <Input placeholder="Emoji" value={newItem.emoji} onChange={e => setNewItem(x=>({...x,emoji:e.target.value}))}/>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Input placeholder="Price" type="number" value={newItem.price} onChange={e => setNewItem(x=>({...x,price:e.target.value}))}/>
                  <Input placeholder="Prep (min)" type="number" value={newItem.prepTime} onChange={e => setNewItem(x=>({...x,prepTime:parseInt(e.target.value)||0}))}/>
                  <select className="border rounded-md px-3 py-2 text-sm bg-background" value={newItem.category} onChange={e => setNewItem(x=>({...x,category:e.target.value}))}>
                    {["Starters","Mains","Desserts","Drinks"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold">Ingredients (linked to stock)</p>
                    <Button size="sm" variant="outline" onClick={addIngRow}><Plus className="w-3 h-3 mr-1"/>Add</Button>
                  </div>
                  {ingredientRows.length === 0 && <p className="text-xs text-muted-foreground">No ingredients — stock won't be deducted for this item.</p>}
                  {ingredientRows.map((row, i) => (
                    <div key={i} className="flex gap-2 items-center mb-2">
                      <select className="flex-1 border rounded-md px-2 py-1.5 text-sm bg-background" value={row.stockId} onChange={e => updateIngRow(i, "stockId", e.target.value)}>
                        {stock.map(s => <option key={s.id} value={s.id}>{s.name} ({s.unit})</option>)}
                      </select>
                      <Input type="number" className="w-20" placeholder="Qty" value={row.qty} onChange={e => updateIngRow(i,"qty",e.target.value)}/>
                      <Button size="icon" variant="ghost" onClick={() => removeIngRow(i)}><Trash2 className="w-4 h-4 text-destructive"/></Button>
                    </div>
                  ))}
                </div>
                <Button className="w-full" onClick={submitMenu}>Save Menu Item</Button>
              </CardContent>
            </Card>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredMenu.map(item => {
              const ings = item.ingredients.map(ing => {
                const si = stock.find(s => s.id === ing.stockId);
                return si ? `${ing.qty} ${si.unit} ${si.name}` : null;
              }).filter(Boolean);
              return (
                <Card key={item.id} className="relative">
                  <Button size="icon" variant="ghost" className="absolute top-2 right-2 text-destructive h-6 w-6" onClick={() => onRemoveMenu(item.id)}><X className="w-3 h-3"/></Button>
                  <CardContent className="pt-4 pb-3">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.category} · ${item.price.toFixed(2)} · {item.prepTime}m</p>
                        {ings.length > 0 && (
                          <div className="mt-1 space-y-0.5">
                            {ings.map((l,j) => <p key={j} className="text-[10px] text-muted-foreground">↳ {l}</p>)}
                          </div>
                        )}
                        {ings.length === 0 && <p className="text-[10px] text-muted-foreground mt-1">No ingredients linked</p>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StockRow({ item, qty, onChange, onRestock, low }) {
  const pct = Math.min(100, Math.round((item.qty / (item.minQty * 3)) * 100));
  return (
    <div className={`rounded-xl border p-3 ${low ? "border-red-500/40 bg-red-500/5" : "border-border"}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">{item.name}</span>
          {low && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">LOW</Badge>}
        </div>
        <span className="text-sm text-muted-foreground">{item.qty} {item.unit} <span className="text-xs">(min {item.minQty})</span></span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-2">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: low ? "#ef4444" : "#10b981" }}/>
      </div>
      <div className="flex gap-2">
        <Input type="number" className="h-8 text-sm" placeholder={`Add ${item.unit}`} value={qty} onChange={e => onChange(e.target.value)}/>
        <Button size="sm" variant="outline" onClick={onRestock}><Plus className="w-3 h-3 mr-1"/>Restock</Button>
      </div>
    </div>
  );
}

// ─── MANAGER VIEW ─────────────────────────────────────────────────────────────
function ManagerView({ orders, completedOrders, stock, menu, lowStock, tables, onUpdateOrder, onUpdateTable, notifications, onClearNotifs }) {
  const today        = new Date().toDateString();
  const todayOrders  = completedOrders.filter(o => new Date(o.closedAt).toDateString() === today);
  const revenue      = todayOrders.reduce((s,o) => s + o.total * 1.1, 0);
  const avgOrder     = todayOrders.length ? revenue / todayOrders.length : 0;

  const typeBreakdown = completedOrders.reduce((acc,o) => { acc[o.type] = (acc[o.type]||0)+1; return acc; }, {});
  const topItems      = (() => {
    const c = {};
    completedOrders.forEach(o => o.items.forEach(it => { c[it.name] = (c[it.name]||0)+it.qty; }));
    return Object.entries(c).sort((a,b) => b[1]-a[1]).slice(0,5);
  })();

  const occupiedCount  = tables.filter(t => t.status === "occupied").length;
  const reservedCount  = tables.filter(t => t.status === "reserved").length;
  const dirtyCount     = tables.filter(t => t.status === "dirty").length;

  return (
    <Tabs defaultValue="overview">
      <div className="flex items-center justify-between mb-4">
        <TabsList>
          <TabsTrigger value="overview">📊 Overview</TabsTrigger>
          <TabsTrigger value="orders">🔔 Live Orders ({orders.length})</TabsTrigger>
          <TabsTrigger value="tables">🗺️ Floor</TabsTrigger>
          <TabsTrigger value="analytics">📈 Analytics</TabsTrigger>
          {notifications.length > 0 && <TabsTrigger value="notifs"><Bell className="w-3 h-3 mr-1 text-amber-500 animate-pulse"/>{notifications.length}</TabsTrigger>}
        </TabsList>
      </div>

      <TabsContent value="overview">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatCard label="Today's Revenue" value={`$${revenue.toFixed(2)}`} color="text-green-500"/>
          <StatCard label="Orders Today" value={todayOrders.length} color="text-blue-500"/>
          <StatCard label="Avg Order Value" value={`$${avgOrder.toFixed(2)}`} color="text-amber-500"/>
          <StatCard label="Active Orders" value={orders.length} color="text-red-500"/>
          <StatCard label="Tables Occupied" value={occupiedCount} color="text-orange-500"/>
          <StatCard label="Reservations" value={reservedCount} color="text-purple-500"/>
          <StatCard label="Needs Cleaning" value={dirtyCount} color="text-slate-500"/>
          <StatCard label="Low Stock" value={lowStock.length} color="text-red-500"/>
        </div>

        {lowStock.length > 0 && (
          <Card className="border-red-500/30 bg-red-500/5 mb-4">
            <CardHeader className="pb-2"><CardTitle className="text-sm text-red-500 flex items-center gap-2"><AlertTriangle className="w-4 h-4"/>Stock Alerts</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {lowStock.map(s => (
                <div key={s.id} className="flex justify-between text-sm border-b border-red-500/10 pb-1">
                  <span>{s.name}</span>
                  <span className="text-red-500 font-semibold">{s.qty} {s.unit} left (min {s.minQty})</span>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Recent Transactions</CardTitle></CardHeader>
          <CardContent>
            {completedOrders.slice(0,6).map(o => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b last:border-0 text-sm">
                <div className="flex items-center gap-2"><span className="font-mono font-bold">{o.id}</span><span className="text-muted-foreground">{o.label}</span></div>
                <span className="font-bold text-green-600">${(o.total*1.1).toFixed(2)}</span>
              </div>
            ))}
            {completedOrders.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">No transactions yet</p>}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="orders">
        <div className="space-y-3 mt-4">
          {orders.length === 0 && <p className="text-center text-muted-foreground py-12">No active orders</p>}
          {orders.map(ord => (
            <OrderCard key={ord.id} order={ord}>
              <div className="flex gap-2 flex-wrap">
                {ord.status === "pending"    && <Button size="sm" variant="outline" onClick={() => onUpdateOrder(ord.id,"preparing")}>→ Preparing</Button>}
                {ord.status === "preparing"  && <Button size="sm" variant="outline" onClick={() => onUpdateOrder(ord.id,"ready")}>→ Ready</Button>}
                {ord.status === "ready"      && <Button size="sm" variant="outline" onClick={() => onUpdateOrder(ord.id,"served")}>→ Served</Button>}
              </div>
            </OrderCard>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="tables">
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          {[["free","text-green-600","Free"],["occupied","text-red-500","Occupied"],["reserved","text-amber-500","Reserved"],["dirty","text-slate-500","Dirty"]].map(([s,cls,l]) => (
            <Badge key={s} variant="outline" className={cls}>{l}</Badge>
          ))}
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
          {tables.map(t => {
            const cls = t.status==="free"?"border-green-500/40 bg-green-500/5":t.status==="occupied"?"border-red-500/40 bg-red-500/5":t.status==="reserved"?"border-amber-500/40 bg-amber-500/5":"border-slate-400/40 bg-slate-500/5";
            return (
              <div key={t.id} className={`rounded-xl border-2 p-2 text-center ${cls}`}>
                <p className="font-extrabold">{t.name}</p>
                <p className="text-[10px] text-muted-foreground">{t.seats} seats</p>
                <p className="text-[10px] capitalize mt-1 font-semibold">{t.status}</p>
                {t.status==="dirty" && <Button size="sm" variant="ghost" className="text-[10px] h-5 mt-1 w-full" onClick={() => onUpdateTable(t.id,{status:"free"})}>Clean ✓</Button>}
              </div>
            );
          })}
        </div>
      </TabsContent>

      <TabsContent value="analytics">
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Order Types</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(typeBreakdown).length === 0 && <p className="text-sm text-muted-foreground">Complete orders to see data</p>}
              {Object.entries(typeBreakdown).map(([type,count]) => (
                <div key={type} className="flex items-center gap-3">
                  <span className="text-sm capitalize w-20">{type}</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width:`${(count/completedOrders.length)*100}%` }}/>
                  </div>
                  <span className="text-sm font-bold w-8 text-right">{count}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Top Menu Items</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {topItems.length === 0 && <p className="text-sm text-muted-foreground">Complete orders to see data</p>}
              {topItems.map(([name,cnt]) => (
                <div key={name} className="flex items-center justify-between text-sm">
                  <span>{name}</span><span className="font-bold text-primary">{cnt} sold</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="notifs">
        <div className="flex items-center justify-between mb-4 mt-4">
          <h3 className="font-bold">Manager Alerts</h3>
          <Button size="sm" variant="ghost" onClick={onClearNotifs}>Clear all</Button>
        </div>
        <div className="space-y-2">
          {notifications.map(n => <NotifRow key={n.id} notif={n}/>)}
          {notifications.length === 0 && <p className="text-muted-foreground text-center py-8">No alerts</p>}
        </div>
      </TabsContent>
    </Tabs>
  );
}
