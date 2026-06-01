import { Bell, BookOpenCheck, Phone, Smile } from "lucide-react";

export default function Header() {
  return (
    <header className="shadow-vui">
      <div className="bg-vui-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <span className="bg-vui-navyDark px-4 py-3">TIỂU HỌC</span>
            <span className="bg-vui-orange px-4 py-3">THCS</span>
            <span className="hidden bg-vui-navyDark px-4 py-3 sm:inline-block">THPT</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-vui-orange px-5 py-3 text-sm font-semibold md:flex">
              <Phone size={17} aria-hidden="true" />
              0987810990
            </div>
            <Bell className="hidden text-vui-yellow md:block" size={24} aria-hidden="true" />
            <div className="flex items-center gap-2 text-sm">
              <Smile className="text-vui-yellow" size={28} aria-hidden="true" />
              <span className="hidden sm:inline">Chào em!</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-vui-orange text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-white text-vui-orange">
              <BookOpenCheck size={26} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-bold">Bạn Học 5 Phút</p>
              <p className="text-sm font-medium text-white">Ôn nhanh, hiểu chắc, không áp lực</p>
            </div>
          </div>
          <div className="hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-vui-orange md:block">
            Khóa học của em
          </div>
        </div>
      </div>
    </header>
  );
}
