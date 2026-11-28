import { Grammar } from '@/types/types';
import { ItemGroup } from '@/components/ui/item';
import { CardGrammar } from '@/components/entities/card-grammar';

export function ListGrammar({ grammars }: { grammars: Grammar[] }) {
	return (
		<ItemGroup className='grid grid-cols-4 gap-2'>
			{grammars.map((grammar, index) => (
				<CardGrammar grammar={grammar} key={index} />
			))}
		</ItemGroup>
	);
}
