import { getAnimeBySlug } from '../../utils/api';
import Link from 'next/link';

export default async function AnimePage({ params }) {
  const { slug } = params;
  const data = await getAnimeBySlug(slug);
  const anime = data || {};

  return (
    <section>
      <div className="flex gap-6">
        <img src={anime.image} alt={anime.title?.romaji || anime.title} className="w-48 h-auto"/>
        <div>
          <h1 className="text-2xl font-bold">{anime.title?.romaji || anime.title}</h1>
          <p className="mt-2">{anime.description || anime.synopsis}</p>
          <div className="mt-4">
            <h3 className="font-semibold">Episodes</h3>
            <ul className="list-disc ml-6">
              {(anime.episodes || []).slice(0,50).map(ep => (
                <li key={ep.id || ep.episodeId || ep._id}>
                  <Link href={`/watch/${ep.id || ep.episodeId || ep._id || ep.number}`}>Episode {ep.number || ep.index || ep.episode}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
