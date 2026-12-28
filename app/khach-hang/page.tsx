import type { Metadata } from "next";
import CustomerPhotoCard from "@/components/CustomerPhotoCard";
import { getContent, heading } from "@/lib/content";

export const metadata: Metadata = {
  title: "Khách hàng của chúng tôi",
  description: "Hình ảnh thực tế từ các công ty, lớp học và đội nhóm đã đặt đồng phục.",
};

export default async function CustomerPhotosPage() {
  const content = await getContent();

  return (
    <main className="shell pt-28 pb-20 sm:pt-32 lg:pt-36">
      <h1 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold uppercase leading-[1.1] text-ink">
        {heading(content, "customer_photos.title", "Khách hàng của chúng tôi")}
      </h1>
      {content.customerPhotos.length > 0 ? (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {content.customerPhotos.map((photo) => (
            <CustomerPhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-muted">Chưa có bài viết nào.</p>
      )}
    </main>
  );
}
