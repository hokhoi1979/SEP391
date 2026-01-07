"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Đăng nhập</h1>
          <p className="text-muted-foreground mt-2">
            Quản lý nhà cho thuê của bạn
          </p>
        </div>

        <form className="bg-white rounded-lg shadow-lg p-8 space-y-4 border border-border">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email hoặc SĐT
            </label>
            <input
              type="text"
              placeholder="Nhập email hoặc số điện thoại"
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm text-muted-foreground">Nhớ tôi</span>
            </label>
            <a
              href="/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              Quên mật khẩu?
            </a>
          </div>

          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition">
            Đăng nhập
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-muted-foreground">
                Hoặc tiếp tục với
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition">
              Google
            </button>
            <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition">
              Facebook
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Chưa có tài khoản?{" "}
            <a
              href="/register"
              className="text-primary font-semibold hover:underline"
            >
              Đăng ký ngay
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
