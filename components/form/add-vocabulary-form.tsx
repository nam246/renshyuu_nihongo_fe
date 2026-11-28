'use client';

import Image from 'next/image';
import { useState } from 'react';
import { toast } from 'sonner';
import { useForm } from '@tanstack/react-form';
import {
	Card,
	CardAction,
	CardHeader,
	CardTitle,
	CardContent,
	CardDescription,
} from '@/components/ui/card';
import { Plus, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Example, Level, WordType, Source } from '@/types/types';
import { Textarea } from '../ui/textarea';

interface VocabularyFormData {
	word: string;
	kana: string;
	romaji: string;
	meaning: string;
	wordType: string;
	level: Level;
	mediaFile: File | null;
	mediaPreview: string;
	examples: Omit<Example, 'id'>[];
	notes: {title: string; description: string;}[];
}

interface VocabularyFormProps {
	lessonId?: string;
}

export function AddVocabularyForm({ lessonId }: VocabularyFormProps) {
	const [mediaPreview, setMediaPreview] = useState<string>('');

	const form = useForm({
		defaultValues: {
			word: '',
			kana: '',
			romaji: '',
			meaning: '',
			wordType: WordType.NOUN,
			level: Level.N5,
			mediaFile: null as File | null,
			mediaPreview: '',
			examples: [{ title: '', description: '' }],
			notes: [{ title: '', description: '' }],
		} as VocabularyFormData,
		onSubmit: async ({ value }) => {
			try {
				const payload = {
					word: value.word,
					kana: value.kana,
					romaji: value.romaji,
					meaning: value.meaning,
					wordType: value.wordType,
					level: value.level,
					lessonId: lessonId,
					examples: value.examples
						.filter((ex: Omit<Example, 'id'>) => ex.title.trim() !== '')
						.map((ex: Omit<Example, 'id'>) => ({
							title: ex.title,
							description: ex.description,
						})),
				};

				const response = await fetch(`http://localhost:5262/api/vocabulary`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify(payload),
				});

				if (!response.ok) {
					const detail = await response.text();
					console.error(response.status, response.url, detail);
					throw new Error(`Failed to create vocabulary: ${response.status} ${detail}`)
				}

				toast.success('Thêm từ vựng thành công!');
				form.reset();
				setMediaPreview('');
			} catch (error: unknown) {
				console.error('Error creating vocabulary:', error);
				const errorMessage =
					error instanceof Error ? error.message : 'Có lỗi xảy ra khi thêm từ vựng';
				toast.error(errorMessage);
			}
		},
	});

	type FieldWithHandleChange = {
		handleChange: (value: File | null) => void;
	};

	const handleMediaChange = (
		e: React.ChangeEvent<HTMLInputElement>,
		field: FieldWithHandleChange,
	) => {
		const file = e.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setMediaPreview(reader.result as string);
				field.handleChange(file);
			};
			reader.readAsDataURL(file);
		}
	};

	const removeMedia = (field: FieldWithHandleChange) => {
		setMediaPreview('');
		field.handleChange(null);
	};

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				e.stopPropagation();
				form.handleSubmit();
			}}
			className='space-y-6'
		>
			{/* Basic Info */}
			<Card>
				<CardHeader>
					<CardTitle>Thông tin cơ bản</CardTitle>
				</CardHeader>

				<CardContent className='grid grid-cols-1 md:grid-cols-2 gap-4'>
					{/* Japanese Word */}
					<form.Field
						name='word'
						validators={{
							onChange: ({ value }) =>
								!value ? 'Vui lòng nhập từ tiếng Nhật' : undefined,
						}}
					>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='word'>Từ tiếng Nhật *</Label>
								<Input
									id='word'
									name='word'
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder='例：日本'
								/>
								{field.state.meta.errors ? (
									<p className='text-sm text-red-500'>
										{field.state.meta.errors.join(', ')}
									</p>
								) : null}
							</div>
						)}
					</form.Field>

					{/* Kana */}
					<form.Field name='kana'>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='kana'>Kana</Label>
								<Input
									id='kana'
									name='kana'
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder='例：にほん'
								/>
							</div>
						)}
					</form.Field>

					{/* Romaji */}
					<form.Field name='romaji'>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='romaji'>Romaji</Label>
								<Input
									id='romaji'
									name='romaji'
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder='例：nihon'
								/>
							</div>
						)}
					</form.Field>

					{/* Meaning */}
					<form.Field
						name='meaning'
						validators={{
							onChange: ({ value }) => (!value ? 'Vui lòng nhập ý nghĩa' : undefined),
						}}
					>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='meaning'>Ý nghĩa *</Label>
								<Input
									id='meaning'
									name='meaning'
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder='Ý nghĩa tiếng Việt'
								/>
								{field.state.meta.errors ? (
									<p className='text-sm text-red-500'>
										{field.state.meta.errors.join(', ')}
									</p>
								) : null}
							</div>
						)}
					</form.Field>

					{/* Word Type */}
					<form.Field name='wordType'>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='wordType'>Loại từ</Label>
								<Select
									value={field.state.value}
									onValueChange={(value) => field.handleChange(value)}
								>
									<SelectTrigger className='w-full'>
										<SelectValue placeholder='Chọn Loại từ' />
									</SelectTrigger>
									<SelectContent>
										<SelectGroup>
											<SelectLabel>Loại từ</SelectLabel>
											{Object.entries(WordType).map(([key, label]) => (
												<SelectItem key={key} value={key}>
													{label}
												</SelectItem>
											))}
										</SelectGroup>
									</SelectContent>
								</Select>
							</div>
						)}
					</form.Field>

					{/* Level */}
					<form.Field name='level'>
						{(field) => (
							<div className='w-full space-y-2'>
								<Label htmlFor='level'>Trình độ</Label>
								<Select
									value={field.state.value}
									onValueChange={(value) => field.handleChange(value as Level)}
								>
									<SelectTrigger className='w-full'>
										<SelectValue placeholder='Chọn trình độ' />
									</SelectTrigger>
									<SelectContent>
										<SelectGroup>
											<SelectLabel>Trình độ</SelectLabel>
											{Object.values(Level).map((lvl, index) => (
												<SelectItem key={index} value={lvl}>
													{lvl}
												</SelectItem>
											))}
										</SelectGroup>
									</SelectContent>
								</Select>
							</div>
						)}
					</form.Field>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Liên kết</CardTitle>
				</CardHeader>
				<CardContent className='grid grid-cols-1 gap-4'>
					<div className='w-full space-y-2'>
						<Label htmlFor='explanation'>Lesson</Label>
						<Select>
							<SelectTrigger className='w-full'>
								<SelectValue placeholder='Chọn Lesson' />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									<SelectLabel>Trình độ</SelectLabel>
									{Object.values(Source).map((src, index) => (
										<SelectItem key={index} value={src}>
											{src}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					</div>
					<div className='w-full space-y-2'>
						<Label htmlFor='explanation'>Nguồn sách giáo khoa</Label>
						<Select>
							<SelectTrigger className='w-full'>
								<SelectValue placeholder='Chọn trình độ' />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									<SelectLabel>Trình độ</SelectLabel>
									{Object.values(Source).map((src, index) => (
										<SelectItem key={index} value={src}>
											{src}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					</div>
				</CardContent>
			</Card>

			{/* Examples */}
			<Card>
				<CardHeader className='flex flex-row items-center justify-between'>
					<CardTitle>Ví dụ</CardTitle>
					<form.Field name='examples' mode='array'>
						{(field) => (
							<Button
								variant={'outline'}
								type='button'
								onClick={() => field.pushValue({ title: '', description: '' })}
							>
								<Plus />
								Thêm ví dụ
							</Button>
						)}
					</form.Field>
				</CardHeader>

				<CardContent className='space-y-4'>
					<form.Field name='examples' mode='array'>
						{(field) => (
							<>
								{field.state.value.map((_, index) => (
									<Card key={index}>
										<CardHeader>
											<CardTitle className='text-sm font-medium'>
												Ví dụ {index + 1}
											</CardTitle>

											<CardAction>
												{field.state.value.length > 1 && (
													<Button
														variant='destructive'
														type='button'
														size='icon'
														onClick={() => field.removeValue(index)}
													>
														<X />
													</Button>
												)}
											</CardAction>
										</CardHeader>

										<CardContent className='grid grid-cols-1 md:grid-cols-2 gap-3'>
											<form.Field name={`examples[${index}].title`}>
												{(subField) => (
													<Input
														value={subField.state.value}
														onBlur={subField.handleBlur}
														onChange={(e) => subField.handleChange(e.target.value)}
														placeholder='Câu tiếng Nhật'
													/>
												)}
											</form.Field>
											<form.Field name={`examples[${index}].description`}>
												{(subField) => (
													<Input
														value={subField.state.value}
														onBlur={subField.handleBlur}
														onChange={(e) => subField.handleChange(e.target.value)}
														placeholder='Dịch tiếng Việt'
													/>
												)}
											</form.Field>
										</CardContent>
									</Card>
								))}
							</>
						)}
					</form.Field>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className='flex flex-row items-center justify-between'>
					<CardTitle>Ghi chú</CardTitle>
					<form.Field name='notes' mode='array'>
						{(field) => (
							<Button
								variant={'outline'}
								type='button'
								onClick={() => field.pushValue({ title: '', description: '' })}
							>
								<Plus />
								Thêm ghi chú
							</Button>
						)}
					</form.Field>
				</CardHeader>

				<CardContent className='space-y-4'>
					<form.Field name='notes' mode='array'>
						{(field) => (
							<>
								{field.state.value.map((_, index) => (
									<Card key={index}>
										<CardHeader>
											<CardTitle className='text-sm font-medium'>
												Ghi chú {index + 1}
											</CardTitle>

											<CardAction>
												{field.state.value.length > 1 && (
													<Button
														variant='destructive'
														type='button'
														size='icon'
														onClick={() => field.removeValue(index)}
													>
														<X />
													</Button>
												)}
											</CardAction>
										</CardHeader>

										<CardContent className='flex flel-col gap-3'>
											<form.Field name={`examples[${index}].title`}>
												{(subField) => (
													<Input
														value={subField.state.value}
														onBlur={subField.handleBlur}
														onChange={(e) => subField.handleChange(e.target.value)}
														placeholder='Tiêu đề'
													/>
												)}
											</form.Field>
											<form.Field name={`examples[${index}].description`}>
												{(subField) => (
													<Textarea
														value={subField.state.value}
														onBlur={subField.handleBlur}
														onChange={(e) => subField.handleChange(e.target.value)}
														placeholder='Nội dung'
													/>
												)}
											</form.Field>
										</CardContent>
									</Card>
								))}
							</>
						)}
					</form.Field>
				</CardContent>
			</Card>

			{/* Submit Button */}
			<div className='flex gap-3'>
				<form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
					{([canSubmit, isSubmitting]) => (
						<Button variant='default' type='submit' disabled={!canSubmit}>
							<Save className='w-4 h-4 mr-2' />
							{isSubmitting ? 'Đang lưu...' : 'Lưu từ vựng'}
						</Button>
					)}
				</form.Subscribe>
				<Button variant='secondary' type='button' onClick={() => form.reset()}>
					Hủy
				</Button>
			</div>
		</form>
	);
}
