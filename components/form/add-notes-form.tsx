'use client';

import { useId } from 'react';
import { Plus } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface AddNotesFormProps {
	objectId: string;
	type: 'vocabulary' | 'grammar' | 'kanji';
}

export function AddNotesForm({ type }: AddNotesFormProps) {
	const formId = useId();
	const itemTypeLabel = {
		vocabulary: 'từ vựng',
		grammar: 'ngữ pháp',
		kanji: 'Kanji',
	}[type];

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button type='button' variant='outline'>
					<Plus />
					Thêm ghi chú
				</Button>
			</DialogTrigger>
			<DialogContent className='sm:max-w-lg'>
				<DialogHeader>
					<DialogTitle>Thêm ghi chú {itemTypeLabel}</DialogTitle>
					<DialogDescription>
						Tạo ghi chú giúp bạn ghi nhớ và ôn tập nội dung.
					</DialogDescription>
				</DialogHeader>

				<div className='grid gap-4'>
					<div className='grid gap-2'>
						<Label htmlFor={`${formId}-title`}>Tiêu đề</Label>
						<Input
							id={`${formId}-title`}
							placeholder='Nhập tiêu đề ghi chú'
						/>
					</div>
					<div className='grid gap-2'>
						<Label htmlFor={`${formId}-content`}>Nội dung ghi chú</Label>
						<Textarea
							id={`${formId}-content`}
							placeholder='Nhập nội dung cần ghi nhớ'
							rows={5}
						/>
					</div>
				</div>

				<DialogFooter>
					<DialogClose asChild>
						<Button type='button' variant='outline'>
							Hủy
						</Button>
					</DialogClose>
					<Button type='button'>Lưu ghi chú</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}