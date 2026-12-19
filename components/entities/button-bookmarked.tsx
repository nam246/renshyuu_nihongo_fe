'use client';

import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useCurrentUser } from '@/hooks/use-currentUser';
import { getBookmarkedIds, setBookmark, type ItemType } from '@/lib/bookmark';

interface ButtonBookmarkedProps {
	itemId: string;
	itemType: ItemType;
	onBookmarkChange?: (isBookmarked: boolean) => void;
}

export function ButtonBookmarked({
	itemId,
	itemType,
	onBookmarkChange,
}: ButtonBookmarkedProps) {
	const { user } = useCurrentUser();
	const userId = user?.id;
	const key = `${userId}:${itemType}:${itemId}`;

	const [status, setStatus] = useState<{ key: string; value: boolean } | null>(null);
	const [isLoading, setIsLoading] = useState(false);

	const isBookmarked = Boolean(userId) && status?.key === key && status.value;
	const isChecking = Boolean(userId) && status?.key !== key;

	useEffect(() => {
		if (!userId) return;
		let ignore = false;

		getBookmarkedIds(userId, itemType)
			.then((ids) => {
				if (!ignore) setStatus({ key, value: ids.has(itemId) });
			})
			.catch((error) => {
				console.error('Error checking bookmark status:', error);
				if (!ignore) setStatus({ key, value: false });
			});

		return () => {
			ignore = true;
		};
	}, [userId, itemType, itemId, key]);

	const handleToggleBookmark = async () => {
		if (!userId) {
			toast.error('Vui lòng đăng nhập để sử dụng tính năng này');
			return;
		}

		const nextState = !isBookmarked;
		setIsLoading(true);

		try {
			await setBookmark(userId, itemType, itemId, nextState);
			setStatus({ key, value: nextState });
			onBookmarkChange?.(nextState);
			toast.success(nextState ? 'Đã thêm bookmark' : 'Đã bỏ bookmark');
		} catch (error) {
			console.error('Bookmark toggle error:', error);
			toast.error('Lỗi khi thao tác bookmark', {
				description: 'Vui lòng thử lại',
			});
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Button
			variant='outline'
			size='icon-sm'
			onClick={handleToggleBookmark}
			disabled={isLoading || isChecking}
			className='hover:bg-gray-100 transition-colors'
			title={isBookmarked ? 'Bỏ bookmark' : 'Thêm bookmark'}
			aria-pressed={isBookmarked}
		>
			<Bookmark
				className={
					isBookmarked ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'
				}
			/>
		</Button>
	);
}