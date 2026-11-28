import { VocabularyCard } from './card-vocabulary';
import { ItemGroup } from '@/components/ui/item';
import { Vocabulary } from '@/types/types';

export function ListVocabulary({
	vocabularies,
}: {
	vocabularies: Vocabulary[];
}) {
	return (
		<ItemGroup className='grid grid-cols-4 gap-2'>
			{vocabularies.map((vocabulary, index) => (
				<VocabularyCard vocabulary={vocabulary} key={index} />
			))}
		</ItemGroup>
	);
}
