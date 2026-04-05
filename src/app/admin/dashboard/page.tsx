"use client";

import { useEffect, useState } from "react";
import { getCategories, getMenuItems, subscribeToOrders } from "@/lib/firestore";
import type { Order } from "@/lib/firestore";
import { Package, FolderOpen, ClipboardList, Clock, CheckCircle2, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    categories: 0,
    products: 0,
    pendingOrders: 0,
    completedOrders: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      const [cats, items] = await Promise.all([getCategories(), getMenuItems()]);
      setStats((prev) => ({
        ...prev,
        categories: cats.length,
        products: items.length,
      }));
    };
    loadStats();

    const unsub = subscribeToOrders((orders: Order[]) => {
      setStats((prev) => ({
        ...prev,
        pendingOrders: orders.filter((o) => o.status === "pending").length,
        completedOrders: orders.filter((o) => o.status === "completed").length,
      }));
    });

    return () => unsub();
  }, []);

  const cards = [
    {
      label: "Kategoriler",
      value: stats.categories,
      icon: FolderOpen,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: "Ürünler",
      value: stats.products,
      icon: Package,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      label: "Bekleyen Siparişler",
      value: stats.pendingOrders,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      label: "Tamamlanan",
      value: stats.completedOrders,
      icon: CheckCircle2,
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
            Genel Bakış
          </h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Restoranınızın anlık durumu
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-border transition-all card-hover"
          >
            <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center ${card.color} mb-4`}>
              <card.icon className="w-6 h-6" />
            </div>
            <div className="text-3xl font-bold text-foreground font-serif mb-1">
              {card.value}
            </div>
            <div className="text-sm text-muted-foreground">{card.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
