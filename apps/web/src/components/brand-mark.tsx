import Image from 'next/image';

const marks: Record<string, string> = {
  'Duoc UC': 'duoc.webp',
  MasterBase: 'masterbase.webp',
  'MasterBase®': 'masterbase.webp',
  'Santander Open Academy': 'santander.webp',
  'EF SET': 'efset.webp',
  'IBM Skills Network': 'ibm.svg',
  SIVIS: 'sivis.webp',
  'LevelUP React': 'levelup.webp',
  'Walmart Chile': 'walmart.webp',
  Turbus: 'turbus.webp',
  // No official logo: a generic empanada mark for the family business.
  'Sociedad Gemma 2 SpA': 'empanadas.svg',
};
export function BrandMark({ name }: { name: string }) {
  const mark = marks[name];
  return mark ? (
    <Image
      className="brand-mark"
      src={`/brands/${mark}`}
      alt=""
      width={48}
      height={48}
      unoptimized
    />
  ) : null;
}
