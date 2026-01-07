"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import PropertyCard from "@/components/property/PropertyCard";
import { Search, MapPin, DollarSign, Home } from "lucide-react";

export default function TenantHome() {
  const [priceRange, setPriceRange] = useState([0, 50000000]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");

  // Mock data
  const properties = [
    {
      id: "1",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop",
      title: "Cho thuê nhà 405A Sư Vạn Hạnh, Quận 10 - 2 mat tiền nhỏ",
      price: 80000000,
      area: 55,
      location: "Quận 10, Hồ Chí Minh",
      imageCount: 7,
      viewCount: 41,
      postedDaysAgo: 1,
      isFeatured: true,
    },
    {
      id: "2",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop",
      title: "Cho thuê nhà mặt tiền đường tổ hiến thành - trung tâm quận 10",
      price: 60000000,
      area: 500,
      location: "Quận 10, Hồ Chí Minh",
      imageCount: 8,
      viewCount: 19,
      postedDaysAgo: 1,
      isFeatured: true,
    },
    {
      id: "3",
      image:
        "https://images.unsplash.com/photo-1565693566231-b2b714d5cbf7?w=500&h=400&fit=crop",
      title:
        "Cho thuê nhà Nguyễn Cần Tài, Tân Phú - Phường tây thạnh, quận 14, hcm",
      price: 22000000,
      area: 100,
      location: "Tân Phú, Hồ Chí Minh",
      imageCount: 9,
      viewCount: 44,
      postedDaysAgo: 3,
      isFeatured: true,
    },
    {
      id: "4",
      image:
        "https://images.unsplash.com/photo-1569098711619-f579a44e4d1d?w=500&h=400&fit=crop",
      title: "Cho thuê nhà mặt tiền đường rạch bùng bình 3 - ngàng 7m",
      price: 34000000,
      area: 105,
      location: "Quận 3, Hồ Chí Minh",
      imageCount: 5,
      viewCount: 254,
      postedDaysAgo: 5,
      isFeatured: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-center mb-2">
            Tìm nhà cho thuê phù hợp
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Khám phá hàng ngàn căn nhà, căn hộ chất lượng cao
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  <MapPin className="inline w-4 h-4 mr-2" />
                  Khu vực
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                >
                  <option value="">Chọn khu vực</option>
                  <option value="q1">Quận 1</option>
                  <option value="q3">Quận 3</option>
                  <option value="q10">Quận 10</option>
                  <option value="tp">Tân Phú</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Home className="inline w-4 h-4 mr-2" />
                  Loại nhà
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                >
                  <option value="">Chọn loại</option>
                  <option value="house">Nhà riêng</option>
                  <option value="apartment">Căn hộ</option>
                  <option value="room">Phòng trọ</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  <DollarSign className="inline w-4 h-4 mr-2" />
                  Giá thuê (triệu)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-2">
                  0 - {priceRange[1]} triệu
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button className="w-full px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-opacity-90 transition flex items-center justify-center gap-2">
                  <Search className="w-4 h-4" />
                  Tìm kiếm
                </button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
              <button className="px-4 py-2 bg-muted text-foreground rounded-lg text-sm hover:bg-opacity-80 transition">
                Tất cả
              </button>
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-opacity-90 transition">
                Gần đây nhất
              </button>
              <button className="px-4 py-2 bg-muted text-foreground rounded-lg text-sm hover:bg-opacity-80 transition">
                Giá thấp nhất
              </button>
              <button className="px-4 py-2 bg-muted text-foreground rounded-lg text-sm hover:bg-opacity-80 transition">
                Phổ biến nhất
              </button>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Tin Siêu Vip nổi bật</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </section>

        {/* More Properties */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Nhà cho thuê nổi bật</h2>
            <button className="text-primary font-semibold hover:underline flex items-center gap-1">
              Xem thêm →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {properties.slice(0, 4).map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                isFeatured={false}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
