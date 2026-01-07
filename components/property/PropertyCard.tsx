"use client";

import { Heart, MapPin, Ruler, Eye, Clock } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface PropertyCardProps {
  id: string;
  image: string;
  title: string;
  price: number;
  area: number;
  location: string;
  imageCount: number;
  viewCount: number;
  postedDaysAgo: number;
  isFeatured?: boolean;
}

export default function PropertyCard({
  id,
  image,
  title,
  price,
  area,
  location,
  imageCount,
  viewCount,
  postedDaysAgo,
  isFeatured = false,
}: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-200 overflow-hidden group">
        {isFeatured && (
          <div className="absolute top-3 left-3 z-10 bg-primary text-white px-2 py-1 rounded text-xs font-bold">
            Tin Siêu Vip
          </div>
        )}

        <Image
          src={image}
          alt={title}
          fill
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute bottom-3 left-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
          {imageCount} ảnh
        </div>

        <button
          onClick={() => setIsFavorited(!isFavorited)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white hover:bg-gray-100 transition"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorited ? "fill-primary text-primary" : "text-gray-400"
            }`}
          />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-sm line-clamp-2 text-foreground hover:text-primary cursor-pointer">
          {title}
        </h3>

        <div className="flex items-center justify-between gap-2">
          <span className="text-primary font-bold text-lg">
            {(price / 1000000).toFixed(0)}M/tháng
          </span>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Ruler className="w-4 h-4" />
            <span>{area} m²</span>
          </div>
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span className="line-clamp-2">{location}</span>
        </div>

        <div className="border-t border-border"></div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{postedDaysAgo} ngày trước</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            <span>{viewCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
