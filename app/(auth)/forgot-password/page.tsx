"use client";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Quên mật khẩu</h1>
          <p className="text-muted-foreground mt-2">
            Nhập email để lấy lại mật khẩu
          </p>
        </div>

        <form className="bg-white rounded-lg shadow-lg p-8 space-y-4 border border-border">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Nhập email đã đăng ký"
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition">
            Gửi liên kết đặt lại
          </button>

          <p className="text-center text-sm text-muted-foreground">
            <a
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              Quay lại đăng nhập
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
