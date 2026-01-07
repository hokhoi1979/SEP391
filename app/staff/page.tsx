"use client";

import Sidebar from "@/components/layout/Sidebar";
import { CheckCircle, Clock, AlertCircle, Users } from "lucide-react";

export default function StaffDashboard() {
  const tasks = [
    {
      id: 1,
      type: "approval",
      title: "Duyệt yêu cầu thuê",
      tenant: "Nguyễn Văn A",
      property: "Căn hộ Quận 10",
      status: "pending",
      priority: "high",
    },
    {
      id: 2,
      type: "maintenance",
      title: "Yêu cầu bảo trì",
      tenant: "Trần Thị B",
      property: "Nhà Quận 3",
      status: "in_progress",
      priority: "high",
    },
    {
      id: 3,
      type: "contract",
      title: "Gia hạn hợp đồng",
      tenant: "Lê Văn C",
      property: "Phòng Tân Phú",
      status: "pending",
      priority: "normal",
    },
  ];

  const stats = [
    {
      label: "Yêu cầu chờ duyệt",
      value: "12",
      color: "bg-orange-100 text-orange-600",
      icon: Clock,
    },
    {
      label: "Đã xử lý hôm nay",
      value: "8",
      color: "bg-green-100 text-green-600",
      icon: CheckCircle,
    },
    {
      label: "Sự cố chưa giải quyết",
      value: "5",
      color: "bg-red-100 text-red-600",
      icon: AlertCircle,
    },
    {
      label: "Khách hàng cần hỗ trợ",
      value: "3",
      color: "bg-blue-100 text-blue-600",
      icon: Users,
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="staff" />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">
              Bảng công việc
            </h1>
            <p className="text-muted-foreground mt-2">
              Quản lý yêu cầu và xử lý nghiệp vụ hằng ngày
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white rounded-lg p-4 border border-border shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-xs font-medium">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-foreground mt-1">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-2 rounded-lg ${stat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Priority Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pending Approvals */}
            <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                Công việc ưu tiên
              </h2>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-4 p-4 bg-muted rounded-lg border border-border hover:shadow-md transition"
                  >
                    <input type="checkbox" className="mt-1 w-4 h-4" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {task.title}
                        </h3>
                        {task.priority === "high" && (
                          <span className="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-bold">
                            Cao
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {task.tenant} • {task.property}
                      </p>
                    </div>
                    <button className="px-3 py-2 bg-primary text-white rounded text-sm font-medium hover:bg-opacity-90 transition">
                      Xem
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold mb-4">Hành động nhanh</h2>
              <div className="space-y-2">
                <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-opacity-90 transition text-sm">
                  + Duyệt yêu cầu
                </button>
                <button className="w-full px-4 py-3 bg-muted text-foreground rounded-lg font-medium hover:bg-opacity-80 transition text-sm">
                  + Tạo hợp đồng
                </button>
                <button className="w-full px-4 py-3 bg-muted text-foreground rounded-lg font-medium hover:bg-opacity-80 transition text-sm">
                  + Tiếp nhận bảo trì
                </button>
                <button className="w-full px-4 py-3 bg-muted text-foreground rounded-lg font-medium hover:bg-opacity-80 transition text-sm">
                  + Hỗ trợ khách hàng
                </button>
              </div>
            </div>
          </div>

          {/* Support Tickets */}
          <div className="mt-6 bg-white rounded-lg p-6 border border-border shadow-sm">
            <h2 className="text-lg font-bold mb-4">Các yêu cầu hỗ trợ mở</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">
                      Khách hàng
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Tài sản
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Vấn đề
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 text-left font-semibold">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((item) => (
                    <tr
                      key={item}
                      className="border-t border-border hover:bg-muted transition"
                    >
                      <td className="px-4 py-3">Khách hàng {item}</td>
                      <td className="px-4 py-3">Quận {item + 9}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Sự cố {item}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-600 rounded text-xs font-semibold">
                          Đang xử lý
                        </span>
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
        </div>
      </main>
    </div>
  );
}
