import type { CustomerPhoto } from "@/lib/content";
import CustomerPhotoCard from "./CustomerPhotoCard";
import SectionHeading from "./SectionHeading";

/** Hai hàng trên máy tính; phần còn lại nằm ở trang /khach-hang. */
const HOME_COUNT = 6;

export default function CustomerPhotos({
  photos,
  title,
  subtitle,
}: {
  photos: CustomerPhoto[];
  title: string;
  subtitle: string;
}) {
  return (
    <section id="khach-hang" className="shell section">
      <SectionHeading
        eyebrow="ẢNH THỰC TẾ"
        title={title}
        subtitle={subtitle}
        action={photos.length > HOME_COUNT ? { label: "Xem tất cả", href: "/khach-hang" } : undefined}
      />
      <div className="mt-6 grid gap-x-6 gap-y-10 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {photos.slice(0, HOME_COUNT).map((photo) => (
          <CustomerPhotoCard key={photo.id} photo={photo} />
        ))}
      </div>
    </section>
  );
}
