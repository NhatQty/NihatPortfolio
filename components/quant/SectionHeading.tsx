type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
};

/*
 * Judul bagian editorial — label uppercase tipis di atas,
 * judul putih di bawahnya, deskripsi abu sekunder.
 * Palet mengikuti tokens halaman proyek (theme.ts).
 */
export default function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-7">
      <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#A3A3A3]">
        {label}
      </p>

      <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] md:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#A3A3A3]">
          {description}
        </p>
      )}
    </div>
  );
}
