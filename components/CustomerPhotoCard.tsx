import Image from "next/image";
import Link from "next/link";
import type { CustomerPhoto } from "@/lib/content";

/** Thẻ một bài khách hàng: ảnh, tiêu đề, 3 dòng đầu của nội dung. */
export default function CustomerPhotoCard({ photo }: { photo: CustomerPhoto }) {
  return (
    <Link href={`/khach-hang/${photo.id}`} className="group block">
      <div className="relative aspect-3/2 overflow-hidden border border-line bg-[#f7f7f7]">
        <Image
          src={photo.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-[#8f633e]">
        {photo.title}
      </h3>
      {photo.content && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#555555]">{photo.content}</p>
      )}
    </Link>
  );
}
