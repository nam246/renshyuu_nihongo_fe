'use client';

import { useId, useState } from 'react';
import { Plus, X } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { Example } from '@/types/types';

type ExampleDraft = Omit<Example, 'id'>;

interface AddExamplesFormProps {
	objectId: string;
	type: 'vocabulary' | 'grammar' | 'kanji';
}

export function AddExamplesForm({ type }: AddExamplesFormProps) {
	const formId = useId();
	const [examples, setExamples] = useState<ExampleDraft[]>([
		{ title: '', description: '' },
	]);

	const updateExample = (
		index: number,
		field: keyof ExampleDraft,
		value: string,
	) => {
		setExamples((current) =>
			current.map((example, currentIndex) =>
				currentIndex === index ? { ...example, [field]: value } : example,
			),
		);
	};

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
					Thêm ví dụ
				</Button>
			</DialogTrigger>
			<DialogContent className='max-h-[85vh] overflow-y-auto sm:max-w-2xl'>
				<DialogHeader>
					<DialogTitle>Thêm ví dụ {itemTypeLabel}</DialogTitle>
					<DialogDescription>
						Nhập câu tiếng Nhật và nghĩa hoặc giải thích cho từng ví dụ.
					</DialogDescription>
				</DialogHeader>

				<div className='space-y-4'>
					{examples.map((example, index) => (
						<div key={index} className='space-y-3 rounded-lg border p-4'>
							<div className='flex items-center justify-between'>
								<h3 className='font-medium'>Ví dụ {index + 1}</h3>
								{examples.length > 1 && (
									<Button
										type='button'
										variant='ghost'
										size='icon-sm'
										aria-label={`Xóa ví dụ ${index + 1}`}
										onClick={() =>
											setExamples((current) =>
												current.filter((_, currentIndex) => currentIndex !== index),
											)
										}
									>
										<X />
									</Button>
								)}
							</div>

							<div className='space-y-2'>
								<label
									htmlFor={`${formId}-example-title-${index}`}
									className='text-sm font-medium'
								>
									Câu ví dụ tiếng Nhật
								</label>
								<Input
									id={`${formId}-example-title-${index}`}
									value={example.title}
									onChange={(event) =>
										updateExample(index, 'title', event.target.value)
									}
									placeholder='例：毎朝、コーヒーを飲みます。'
								/>
							</div>

							<div className='space-y-2'>
								<label
									htmlFor={`${formId}-example-description-${index}`}
									className='text-sm font-medium'
								>
									Nghĩa hoặc giải thích
								</label>
								<Textarea
									id={`${formId}-example-description-${index}`}
									value={example.description}
									onChange={(event) =>
										updateExample(index, 'description', event.target.value)
									}
									placeholder='Ví dụ: Mỗi sáng tôi uống cà phê.'
									rows={2}
								/>
							</div>
						</div>
					))}

					<Button
						type='button'
						variant='outline'
						onClick={() =>
							setExamples((current) => [
								...current,
								{ title: '', description: '' },
							])
						}
					>
						<Plus />
						Thêm dòng ví dụ
					</Button>
				</div>

				<DialogFooter>
					<DialogClose asChild>
						<Button type='button' variant='outline'>
							Hủy
						</Button>
					</DialogClose>
					<Button type='button'>Lưu ví dụ</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}