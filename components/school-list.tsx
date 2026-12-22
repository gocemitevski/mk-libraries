import Link from 'next/link';
import { SchoolKindBadge, VerificationBadge } from '@/components/library-card';
import type { Library } from '@/src/lib/schema';

/** До оволку училишта се прикажуваат како картички, над тоа како список. */
export const SCHOOL_CARD_LIMIT = 6;

/**
 * Список на училишни библиотеки, без картички.
 *
 * Скопје има над сто, а целата група неколку стотици: како картички страницата
 * тежи речиси 2 MB. Списокот ги носи само името, видот на училиштето и
 * статусот кога не е потврден - сè друго е на деталната страница.
 */
export function SchoolList({ libraries }: { libraries: Library[] }) {
  return (
    <ul className="list-unstyled row row-cols-1 row-cols-lg-2 g-2 mb-0">
      {libraries.map((l) => (
        <li className="col" key={l.slug}>
          <div className="d-flex flex-wrap align-items-baseline gap-2">
            <Link href={`/biblioteki/${l.slug}/`}>{l.name.replace(' / Библиотека', '')}</Link>
            <SchoolKindBadge kind={l.schoolKind} />
            {l.verification.level !== 'confirmed' && <VerificationBadge library={l} compact />}
          </div>
        </li>
      ))}
    </ul>
  );
}
