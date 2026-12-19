'use client';
import { useState } from 'react';

import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContextMenuItem } from '@/components/ui/context-menu';
import { toast } from 'sonner';

export function ButtonCopy({ character }: { character: string }) {
	const [copied, setCopied] = useState(false);
	const handleCopy = (text: string) => {
		navigator.clipboard.writeText(text);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};
	return (
		<Button variant='secondary' onClick={() => handleCopy(character)}>
			{copied ? (
				<>
					<Check className='size-4' />
					<span>Đã sao chép</span>
				</>
			) : (
				<>
					<Copy className='size-4' />
					<span>Sao chép</span>
				</>
			)}
		</Button>
	);
}

export function ContextMenuItemCopy({ character }: { character: string }) {
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(character);
			toast.success('Đã Copy');
		} catch (error) {
			toast.error('Copy không thành công!', {
				description: 'Error: ' + error,
			});
		}
	};
	return (
		<ContextMenuItem onClick={handleCopy}>
			<Copy />
			Sao chép chữ Kanji
		</ContextMenuItem>
	);
}