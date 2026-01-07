"use client";

import Sidebar from "@/components/layout/Sidebar";
import {
  BarChart3,
  Users,
  Home,
  CreditCard,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      label: "Tổng nhà cho thuê",
      value: "1,234",
      change: "+12%",
      icon: Home,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Tổng người dùng",
      value: "5,678",
      change: "+8%",
      icon: Users,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Doanh thu tháng",
      value: "234.5M",
      change: "+23%",
      icon: CreditCard,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Hợp đồng hoạt động",
      value: "456",
      change: "+5%",
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Chào mừng trở lại, Admin
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white rounded-lg p-6 border border-border shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-muted-foreground text-sm font-medium">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold text-foreground mt-2">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-sm text-green-600 font-semibold">
                    {stat.change} vs tháng trước
                  </p>
                </div>
              );
            })}
          </div>

          {/* Tables Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Contracts */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4">Hợp đồng gần đây</h2>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-sm">Hợp đồng #123{item}</p>
                      <p className="text-xs text-muted-foreground">
                        Nguyễn Văn A - Quận 10
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-600 rounded text-xs font-semibold">
                      Hoạt động
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Partnership Requests */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4">
                Yêu cầu hợp tác chưa duyệt
              </h2>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-sm">Chủ nhà {item}</p>
                      <p className="text-xs text-muted-foreground">
                        {5 + item} căn hộ
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-600 rounded text-xs font-semibold">
                      Chờ duyệt
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Doanh thu 12 tháng
              </h2>
              <div className="flex items-end gap-2 h-48">
                {[10, 15, 12, 20, 18, 25, 22, 28, 26, 30, 28, 35].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t h-full hover:opacity-80 transition cursor-pointer"
                      style={{ height: `${(height / 35) * 100}%` }}
                      title={`Tháng ${i + 1}`}
                    />
                  )
                )}
              </div>
            </div>

            {/* System Alerts */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Cảnh báo hệ thống
              </h2>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm font-semibold text-red-700">
                    2 hợp đồng sắp hết hạn
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Cần xử lý trong 7 ngày
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm font-semibold text-yellow-700">
                    5 thanh toán quá hạn
                  </p>
                  <p className="text-xs text-yellow-600 mt-1">Tổng: 2.5M đ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
