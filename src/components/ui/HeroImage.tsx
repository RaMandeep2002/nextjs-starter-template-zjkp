import Image from "next/image";

/* The photo beside the text in a service page hero. Stock photos are
   decorative, so they carry no alt text. Swap src to change the photo. */
export type HeroPhoto = {
  src: string;
  /** CSS object-position, to keep the subject in frame. */
  position?: string;
};

export function HeroImage({ photo }: { photo: HeroPhoto }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-line bg-raised lg:aspect-[5/4]">
      <Image
        src={photo.src}
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover"
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
    </div>
  );
}
