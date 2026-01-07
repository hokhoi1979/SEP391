"use client";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Đăng ký</h1>
          <p className="text-muted-foreground mt-2">Tạo tài khoản để bắt đầu</p>
        </div>

        <form className="bg-white rounded-lg shadow-lg p-8 space-y-4 border border-border">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Họ
              </label>
              <input
                type="text"
                placeholder="Họ"
                className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tên
              </label>
              <input
                type="text"
                placeholder="Tên"
                className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Nhập email"
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Số điện thoại
            </label>
            <input
              type="tel"
              placeholder="Nhập số điện thoại"
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Mật khẩu
            </label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              placeholder="Xác nhận mật khẩu"
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <label className="flex items-start gap-2">
            <input type="checkbox" className="w-4 h-4 mt-1" />
            <span className="text-sm text-muted-foreground">
              Tôi đồng ý với{" "}
              <a href="/policy" className="text-primary hover:underline">
                Điều khoản dịch vụ
              </a>{" "}
              và{" "}
              <a href="/policy" className="text-primary hover:underline">
                Chính sách riêng tư
              </a>
            </span>
          </label>

          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition">
            Đăng ký
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Đã có tài khoản?{" "}
            <a
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              Đăng nhập
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
