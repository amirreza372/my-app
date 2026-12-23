// components/Footer.tsx
export default function Footer() {
  return (
    <footer id="about" className="mt-20 border-t border-slate-700/50 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* برند */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-2xl">
                ⛅
              </div>
              <h3 className="text-xl font-bold text-white">هوایار</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              هوایار یک سرویس پیش‌بینی آب و هوای هوشمند است که اطلاعات دقیق
              و به‌روز را برای شهرهای ایران و سراسر جهان ارائه می‌دهد.
            </p>
          </div>

          {/* لینک‌ها */}
          <div>
            <h4 className="font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-sky-400 transition">شهرهای پرجمعیت</a></li>
              <li><a href="#" className="hover:text-sky-400 transition">پیش‌بینی هفتگی</a></li>
              <li><a href="#" className="hover:text-sky-400 transition">هشدارهای هواشناسی</a></li>
              <li><a href="#" className="hover:text-sky-400 transition">API برای توسعه‌دهندگان</a></li>
            </ul>
          </div>

          {/* تماس */}
          <div>
            <h4 className="font-bold text-white mb-4">ارتباط با ما</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>📧 info@havayar.ir</li>
              <li>📱 @havayar_ir</li>
              <li>📍 تهران، ایران</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} هوایار - تمامی حقوق محفوظ است
        </div>
      </div>
    </footer>
  );
}