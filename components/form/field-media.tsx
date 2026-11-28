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

export default function FieldMedia({form}) {

    return (
        <Card>
				<CardHeader>
					<CardTitle>Hình ảnh minh họa</CardTitle>
				</CardHeader>

				<CardContent>
					<form.Field name='mediaFile'>
						{(field) => (
							<div className='w-full space-y-4'>
								<Label>Tải lên hình ảnh</Label>
								<Input
									type='file'
									accept='image/*'
									onChange={(e) => handleMediaChange(e, field)}
								/>
								<CardDescription>Hỗ trợ: JPG, PNG, GIF (Tối đa 5MB)</CardDescription>
								{mediaPreview && (
									<div className='relative inline-block mt-2'>
										<Image
											src={mediaPreview}
											alt='Preview'
											width={200}
											height={200}
											className='max-w-xs h-auto rounded-lg border border-gray-300'
										/>
										<Button
											variant='destructive'
											type='button'
											onClick={() => removeMedia(field)}
											className='absolute -top-2 -right-2'
										>
											<X className='w-4 h-4' />
										</Button>
									</div>
								)}
							</div>
						)}
					</form.Field>
				</CardContent>
			</Card>
    )
}