import { siteConfig } from '../config/siteConfig';

export function AnnouncementBar() {
  return (
    <div
      className="bg-[#293044] text-white"
      role="region"
      aria-label="Announcement"
    >
      <div className="mx-auto max-w-6xl px-4 py-2.5 text-center sm:px-6 lg:px-8">
        <p className="text-xs leading-relaxed tracking-[0.01em] sm:text-[13px]">
          {siteConfig.brand.announcement}
        </p>
      </div>
    </div>
  );
}
