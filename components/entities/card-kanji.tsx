'use client';

import { Kanji } from '@/types/types';
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
	CardAction,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemFooter,
	ItemHeader,
	ItemTitle,
	ItemMedia
} from '@/components/ui/item';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from '@/components/ui/context-menu';

import { ItemLevelBadge } from './item-level-badge';
import { ButtonBookmarked } from './button-bookmarked';
import { ButtonCopy, ContextMenuItemCopy } from './button-copy';
import { ButtonAudio, ContextMenuItemAudio } from './button-audio';
import { BookOpen, Copy, Eye, SquareStack, Volume2 } from 'lucide-react';
import { ItemExample } from './item-example';
import { Separator } from '@/components/ui/separator';

export function CardKanji({ kanji }: { kanji: Kanji }) {
	return (
		<Card>
			{/* Header with level and bookmark */}
			<CardHeader className='flex items-start justify-between mb-3'>
				<div className='flex gap-2 items-center'>
					<ItemLevelBadge level={kanji.level} />
					{kanji.strokeCount && (
						<span className='text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded'>
							{kanji.strokeCount} nét
						</span>
					)}
				</div>
				<ButtonBookmarked
					itemId={kanji.id}
					itemType='kanji'
				/>
			</CardHeader>

			<CardContent>
				{/* Kanji character display */}
				<div className='mb-4 p-4 bg-linear-to-br from-blue-50 to-blue-100 rounded-lg text-center'>
					<div className='flex kanjis-center justify-between'>
						<div className='flex-1'>
							<p className='text-5xl font-bold text-gray-900 mb-2'>
								{kanji.character}
							</p>
							<p className='text-sm text-gray-600'>Ý nghĩa: {kanji.meaning}</p>
						</div>
					</div>
				</div>

				{/* Onyomi and Kunyomi */}
				{/* <div className='mb-3 pb-3 border-b border-gray-200'>
					<div className='grid grid-cols-2 gap-3'>
						<div>
							<p className='text-xs font-medium text-gray-600 uppercase'>Âm On</p>
							<p className='text-sm font-semibold text-gray-900'>
								{kanji.onyomi || 'N/A'}
							</p>
						</div>
						<div>
							<p className='text-xs font-medium text-gray-600 uppercase'>Âm Kun</p>
							<p className='text-sm font-semibold text-gray-900'>
								{kanji.kunyomi || 'N/A'}
							</p>
						</div>
					</div>
				</div> */}

				{/* Examples if available */}
				{kanji.examples && kanji.examples.length > 0 && (
					<div className='mb-3 pb-3 border-b border-gray-200'>
						<p className='text-sm font-medium text-gray-700 mb-2'>
							Từ vựng sử dụng ({kanji.examples.length})
						</p>
						<div className='space-y-2'>
							{kanji.examples.slice(0, 2).map((example, idx) => (
								<div
									key={idx}
									className='text-sm p-2 bg-green-50 rounded border border-green-200'
								>
									<p className='font-medium text-gray-900'>{example.title}</p>
									<p className='text-gray-600'>{example.description}</p>
								</div>
							))}
							{kanji.examples.length > 2 && (
								<p className='text-xs text-gray-500'>
									+{kanji.examples.length - 2} từ khác
								</p>
							)}
						</div>
					</div>
				)}
			</CardContent>

			{/* Actions */}
			<CardFooter className='flex gap-2'>
				<ButtonCopy character={kanji.character} />
				<KanjiDetails kanji={kanji} />
				<ButtonAudio word={kanji.character} />
			</CardFooter>
		</Card>
	);
}

export function ItemKanji({
	kanji,
	...props
}: { kanji: Kanji } & React.ComponentProps<typeof Item>) {
	return (
		<ContextMenu>
			<ContextMenuTrigger>
				<Item variant="outline" {...props} className='cursor-pointer'>
					<ItemContent>
						<ItemTitle>
							<div className="flex h-5 items-center gap-4 text-sm">
								<span className='font-bold text-xl text-primary'>{kanji.character}</span>
								<Separator orientation="vertical" />
								{kanji.kunYomi.map((ky, index) => (
									<span key={index}>{ky}</span>
								))}
							</div>
						</ItemTitle>
						<ItemDescription>
							{kanji.meaning}
						</ItemDescription>
					</ItemContent>
				</Item>
			</ContextMenuTrigger>
			<ContextMenuContent>
				<ContextMenuItem>
					<BookOpen />
					Đánh dấu
				</ContextMenuItem>
				<ContextMenuItem>
					<SquareStack />
					Xem thẻ
				</ContextMenuItem>
				<ContextMenuItem>
					<Eye />
					Xem chi tiết
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItemCopy character={kanji.character} />
				<ContextMenuItemAudio word={kanji.character} />
			</ContextMenuContent>
		</ContextMenu>
	)
}

export function KanjiDetails({ kanji }: { kanji: Kanji }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				{/* <Button variant='outline' size="icon-sm"><Eye /></Button> */}
				<ItemKanji kanji={kanji} />
			</DialogTrigger>
			<DialogContent className='min-w-[1000]'>
				<DialogHeader>
					<DialogTitle>Chi tiết từ <span className='text-primary'>{kanji.character}</span></DialogTitle>
					<DialogDescription>
						<ItemLevelBadge level={kanji.level} />
					</DialogDescription>
				</DialogHeader>
				{/* Header với gradient background */}
				
				<Item variant='muted' className=''>
					<ItemContent>
						<ItemTitle className='text-4xl text-primary font-bold tracking-tight'>
							{kanji.character}
						</ItemTitle>
						<ItemDescription className='text-xl'>
							{kanji.meaning}
						</ItemDescription>
					</ItemContent>
					<ItemActions>
						<ButtonAudio word={kanji.character} />
					</ItemActions>
				</Item>
				<h3>Các ví dụ sử dụng từ vựng trong ngữ cảnh thực tế</h3>
				{kanji.examples &&
					kanji.examples.map((example, index) => (
						<ItemExample key={index} example={example} />
					))}
				<DialogFooter>
					<DialogClose asChild>
						<Button variant='outline'>Đóng</Button>
					</DialogClose>
					<Button>
						<BookOpen className='w-4 h-4' />
						Thêm vào bộ học
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
