"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Menu, X, User, Bell } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">
                RH
              </div>
              <span className="font-bold text-xl text-primary">RentalHub</span>
            </Link>

            {/* <div
              className={`flex-1 max-w-xs flex items-center gap-2 px-3 py-2 rounded-lg border transition ${
                isSearchFocused
                  ? "border-primary bg-white shadow-md"
                  : "border-border bg-muted"
              }`}
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="flex-1 bg-transparent outline-none text-sm"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </div> */}

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-muted rounded-lg transition">
                <Bell className="w-5 h-5 text-foreground" />
              </button>
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-opacity-90 transition"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold text-sm">
              RH
            </div>
          </Link>

          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-muted">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-muted rounded-lg transition"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="mt-3 space-y-2 border-t border-border pt-3">
            <a
              href="#"
              className="block px-3 py-2 text-sm font-medium hover:bg-muted rounded"
            ></a>
            <a
              href="#"
              className="block px-3 py-2 text-sm font-medium hover:bg-muted rounded"
            ></a>
            <a
              href="#"
              className="block px-3 py-2 text-sm font-medium hover:bg-muted rounded"
            >
              Giga Fix
            </a>
            <div className="flex gap-2 pt-3">
              <Link
                href="/login"
                className="flex-1 px-3 py-2 text-sm font-medium text-center bg-primary text-white rounded hover:bg-opacity-90"
              >
                Đăng nhập
              </Link>
              <Link
                href="/post"
                className="flex-1 px-3 py-2 text-sm font-medium text-center bg-primary text-white rounded hover:bg-opacity-90"
              >
                Đăng tin
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
