'use client';

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Chi tiết căn hộ #{params.id}</h1>
      <p className="text-muted-foreground mb-8">Thông tin chi tiết về căn hộ</p>
      {/* Content will be added */}
    </div>
  );
}
