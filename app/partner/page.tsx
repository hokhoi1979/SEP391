"use client";

import Sidebar from "@/components/layout/Sidebar";
import { Home, TrendingUp, CreditCard, FileText } from "lucide-react";

export default function PartnerDashboard() {
  const properties = [
    {
      id: 1,
      name: "Căn hộ Quận 10",
      address: "405A Sư Vạn Hạnh",
      price: "80M/tháng",
      status: "Cho thuê",
      revenue: "80M",
      commission: "8M (10%)",
    },
    {
      id: 2,
      name: "Nhà Quận 3",
      address: "Đường Tổ Hiến Thành",
      price: "60M/tháng",
      status: "Cho thuê",
      revenue: "60M",
      commission: "6M (10%)",
    },
    {
      id: 3,
      name: "Phòng Tân Phú",
      address: "Nguyễn Cần Tài",
      price: "22M/tháng",
      status: "Trống",
      revenue: "0M",
      commission: "0M",
    },
  ];

  const stats = [
    {
      label: "Tổng tài sản",
      value: "5",
      icon: Home,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Doanh thu tháng",
      value: "140M",
      icon: CreditCard,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Hoa hồng nhận",
      value: "14M",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Hợp đồng hoạt động",
      value: "3",
      icon: FileText,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="landlord" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">
              Dashboard Chủ nhà hợp tác
            </h1>
            <p className="text-muted-foreground mt-2">
              Quản lý tài sản và theo dõi doanh thu
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white rounded-lg p-6 border border-border shadow-sm"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-muted-foreground text-sm">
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
                </div>
              );
            })}
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-6 border border-border shadow-sm mb-6">
            <h2 className="text-lg font-bold mb-4">Danh sách tài sản</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">
                      Tên tài sản
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Địa chỉ
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Giá thuê
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Doanh thu
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Hoa hồng
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((prop) => (
                    <tr
                      key={prop.id}
                      className="border-t border-border hover:bg-muted transition"
                    >
                      <td className="px-4 py-3 font-semibold">{prop.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {prop.address}
                      </td>
                      <td className="px-4 py-3">{prop.price}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            prop.status === "Cho thuê"
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {prop.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-primary">
                        {prop.revenue}
                      </td>
                      <td className="px-4 py-3 text-green-600 font-semibold">
                        {prop.commission}
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:underline font-medium">
                          Chi tiết
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4">
                Doanh thu 6 tháng gần đây
              </h2>
              <div className="flex items-end gap-2 h-48">
                {[10, 15, 12, 20, 18, 25].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t h-full hover:opacity-80 transition cursor-pointer"
                    style={{ height: `${(height / 25) * 100}%` }}
                    title={`Tháng ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Recent Invoices */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4">Hóa đơn gần đây</h2>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-sm">
                        Hóa đơn #202{item}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Tháng {item} - 100M
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-600 rounded text-xs font-semibold">
                      Đã thanh toán
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
