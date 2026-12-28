import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Phone } from "@/components/icons";
import { CONTACT } from "@/lib/contact";
import { getContent } from "@/lib/content";

type RouteProps = { params: Promise<{ id: string }> };

const DESCRIPTION_LENGTH = 160;

async function findPhoto(props: RouteProps) {
  const { id } = await props.params;
  const { customerPhotos } = await getContent();
  return customerPhotos.find((photo) => String(photo.id) === id);
}

export async function generateMetadata(props: RouteProps): Promise<Metadata> {
  const photo = await findPhoto(props);
  if (!photo) return { title: "Không tìm thấy bài viết" };

  const description = photo.content.slice(0, DESCRIPTION_LENGTH) || undefined;
  return {
    title: photo.title,
    description,
    openGraph: { title: photo.title, description, images: [photo.image] },
  };
}

export default async function CustomerPhotoPage(props: RouteProps) {
  const photo = await findPhoto(props);
  if (!photo) notFound();

  return (
    <main className="shell pt-28 pb-20 sm:pt-32 lg:pt-36">
      <article className="mx-auto max-w-3xl">
        <Link href="/khach-hang" className="text-sm font-semibold text-[#8f633e] underline-offset-4 hover:underline">
          ← Tất cả bài khách hàng
        </Link>
        <h1 className="mt-4 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight text-ink">
          {photo.title}
        </h1>
        {/* API không trả kích thước: width/height chỉ là gợi ý, ảnh giữ tỉ lệ thật. */}
        <Image
          src={photo.image}
          alt={photo.title}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 768px"
          className="mt-6 h-auto w-full border border-line"
        />
        {photo.content && (
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-ink">{photo.content}</p>
        )}

        <div className="mt-10 border border-line bg-[#fbfbfb] p-6">
          <p className="text-base font-bold text-ink">Bạn cũng muốn đặt áo cho đội nhóm của mình?</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={CONTACT.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center bg-[#8f633e] px-6 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#734d2c]"
            >
              Nhắn Zalo nhận báo giá
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-11 items-center gap-2 border border-line-strong bg-white px-6 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-black"
            >
              <Phone className="h-3.5 w-3.5 text-[#8f633e]" /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
