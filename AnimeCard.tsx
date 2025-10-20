import Link from 'next/link';

export default function AnimeCard({ anime }) {
  const a = anime || anime.anime || anime;
  const title = a.title?.romaji || a.title || a.name;
  const img = a.image || a.cover || a.thumbnail;
  const slug = a.id || a.slug || a._id || a.name;

  return (
    <Link href={`/anime/${slug}`} className="block border rounded overflow-hidden">
      <img src={img} alt={title} className="w-full h-40 object-cover"/>
      <div className="p-2">
        <h4 className="text-sm font-medium">{title}</h4>
      </div>
    </Link>
  );
}
