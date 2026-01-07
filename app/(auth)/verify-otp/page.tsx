"use client";

export default function VerifyOtpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Xác minh OTP</h1>
          <p className="text-muted-foreground mt-2">Nhập mã OTP đã được gửi</p>
        </div>

        <form className="bg-white rounded-lg shadow-lg p-8 space-y-4 border border-border">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Mã OTP
            </label>
            <input
              type="text"
              placeholder="Nhập 6 chữ số"
              maxLength={6}
              className="w-full px-4 py-2 text-center text-2xl tracking-widest border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition">
            Xác minh
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Không nhận được mã?{" "}
            <button
              type="button"
              className="text-primary font-semibold hover:underline"
            >
              Gửi lại
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
