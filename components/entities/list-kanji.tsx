import { ItemGroup } from '@/components/ui/item';
import { Kanji } from '@/types/types';
import {ItemKanji, KanjiDetails} from './card-kanji';

export function ListKanji({ kanjis }: { kanjis: Kanji[] }) {
	return (
		<ItemGroup className='grid grid-cols-4 gap-2'>
			{kanjis.map((kanji, index) => (
				// <ItemKanji kanji={kanji} key={index} />
				<KanjiDetails kanji={kanji} key={index} />
			))}
		</ItemGroup>
	);
}
