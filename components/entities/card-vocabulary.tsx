'use client';

import { Vocabulary } from '@/types/types';
import { Eye } from 'lucide-react';
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemFooter,
	ItemHeader,
	ItemTitle,
} from '@/components/ui/item';
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';

import { ItemLevelBadge } from './item-level-badge';
import { ItemWordTypeBadge } from './item-wordtype-badge';
import { ButtonBookmarked } from './button-bookmarked';
import { ButtonAudio } from './button-audio';
import {
	Card,
	CardAction,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ItemExample } from './item-example';
import { AddExamplesForm } from '@/components/form/add-examples-form';
import { AddNotesForm } from '@/components/form/add-notes-form';

export const VocabularyCard = ({ vocabulary }: { vocabulary: Vocabulary }) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>
					<div className='flex gap-2'>
						<ItemLevelBadge level={vocabulary.level} />
						<ItemWordTypeBadge wordType={vocabulary.wordType} />
					</div>
				</CardTitle>
				<CardAction>
					<ButtonBookmarked
						itemId={vocabulary.id}
						itemType='vocabulary'
					/>
				</CardAction>
			</CardHeader>
			<CardContent>
				<ItemTitle className='font-bold text-xl'>
					{vocabulary.word}
					<ButtonAudio word={vocabulary.word} />
				</ItemTitle>

				<ItemDescription>
					{/* Nên thêm cách đọc bằng hiragana katakana */}
					{vocabulary.romaji}
				</ItemDescription>

				<div>Ý nghĩa: {vocabulary.meaning}</div>
			</CardContent>
			<CardFooter>
				<VocabularyDetails vocabulary={vocabulary} />
			</CardFooter>
		</Card>
	);
};

export function VocabularyDetails({ vocabulary }: { vocabulary: Vocabulary }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant='outline' size='icon-sm'>
					<Eye />
				</Button>
			</DialogTrigger>
			<DialogContent className='min-w-[1000]'>
				<DialogHeader>
					<DialogTitle>Chi tiết Từ vựng</DialogTitle>
					<DialogDescription>
						Make changes to your profile here. Click save when you&apos;re done.
					</DialogDescription>
				</DialogHeader>
				<Card>
					<CardHeader>
						<CardTitle>
							<div className='flex gap-2'>
								<ItemLevelBadge level={vocabulary.level} />
								<ItemWordTypeBadge wordType={vocabulary.wordType} />
							</div>
						</CardTitle>
						<CardAction className='gap-2'>
							<ButtonBookmarked
								itemId={vocabulary.id}
								itemType='vocabulary'
							/>
						</CardAction>
					</CardHeader>
					<CardContent>
						<ItemTitle className='font-bold text-xl'>
							{vocabulary.word}
							<ButtonAudio word={vocabulary.word} />
						</ItemTitle>

						<ItemDescription>
							{/* Nên thêm cách đọc bằng hiragana katakana */}
							{vocabulary.romaji}
						</ItemDescription>

						<div>Ý nghĩa: {vocabulary.meaning}</div>
					</CardContent>
					<CardFooter>

					</CardFooter>
				</Card>
				
				<Tabs defaultValue='examples' className='w-full'>
					<TabsList>
						<TabsTrigger value='examples'>
							Ví dụ ({vocabulary.examples?.length || 0})
						</TabsTrigger>
						<TabsTrigger value='notes'>Ghi chú</TabsTrigger>
					</TabsList>
					<TabsContent value='examples' className='space-y-4 mt-4'>
						<AddExamplesForm objectId={vocabulary.id} type='vocabulary' />
						{vocabulary.examples && vocabulary.examples.length > 0 ? (
							vocabulary.examples.map((example, index) => (
								<ItemExample key={example.id || index} example={example} />
							))
						) : (
							<Item variant='outline'>
								<ItemContent>Đang cập nhật ví dụ.</ItemContent>
							</Item>
						)}
					</TabsContent>
					<TabsContent value='notes' className='mt-4'>
						<div className='space-y-4'>
							<AddNotesForm objectId={vocabulary.id} type='vocabulary' />
							<Item variant='outline'>
								<ItemContent>Chưa có ghi chú nào.</ItemContent>
							</Item>
						</div>
					</TabsContent>
				</Tabs>

				<DialogFooter>
					<DialogClose asChild>
						<Button variant='outline'>Đóng</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
