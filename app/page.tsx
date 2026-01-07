import Link from "next/link";
import Header from "@/components/layout/Header";
import { ArrowRight, Home, Users, BarChart3, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className=" py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Nền tảng quản lý nhà cho thuê hiện đại
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Kết nối chủ nhà, người thuê và đội vận hành trong một hệ thống duy
              nhất
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/tenant"
                className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition"
              >
                Tìm nhà để thuê
              </Link>
              <Link
                href="/post"
                className="px-8 py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-opacity-80 transition"
              >
                Đăng tin
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-muted py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">1K+</p>
                <p className="text-muted-foreground">Căn hộ cho thuê</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">5K+</p>
                <p className="text-muted-foreground">Người dùng hoạt động</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">500+</p>
                <p className="text-muted-foreground">Hợp đồng</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">100+</p>
                <p className="text-muted-foreground">Chủ nhà hợp tác</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Bắt đầu hôm nay</h2>
            <p className="text-muted-foreground mb-8">
              Tham gia hàng nghìn người dùng đang quản lý nhà cho thuê hiệu quả
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/login"
                className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="px-8 py-3 bg-muted text-foreground rounded-lg font-semibold hover:bg-opacity-80 transition"
              >
                Đăng ký
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-foreground text-background py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-bold mb-4">RentalHub</h4>
                <p className="text-sm opacity-70">
                  Nền tảng quản lý nhà cho thuê hiện đại và dễ sử dụng
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Sản phẩm</h4>
                <ul className="space-y-2 text-sm opacity-70">
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Tìm nhà
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Quản lý tài sản
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Hóa đơn
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Công ty</h4>
                <ul className="space-y-2 text-sm opacity-70">
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Về chúng tôi
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Liên hệ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Blog
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Pháp lý</h4>
                <ul className="space-y-2 text-sm opacity-70">
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Điều khoản
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-100">
                      Quyền riêng tư
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-background/20 pt-8 text-center text-sm opacity-70">
              <p>&copy; 2026 RentalHub. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
