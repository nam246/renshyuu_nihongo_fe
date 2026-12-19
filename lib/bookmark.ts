export type ItemType = 'vocabulary' | 'grammar' | 'kanji';

interface PagedResult {
	items: { id: string }[];
	totalCount: number;
}

const API_URL = 'http://localhost:5262/api/bookmark';
const cache = new Map<string, Promise<Set<string>>>();

async function request(path: string, method: 'GET' | 'POST' | 'DELETE' = 'GET') {
	const token = localStorage.getItem('accessToken'); // đổi theo nơi bạn lưu token

	const response = await fetch(`${API_URL}/${path}`, {
		method,
		headers: token ? { Authorization: `Bearer ${token}` } : undefined,
	});

	// DELETE trả 404 nghĩa là đã bỏ bookmark từ trước
	const alreadyRemoved = method === 'DELETE' && response.status === 404;
	if (!response.ok && !alreadyRemoved) {
		throw new Error(`HTTP ${response.status}`);
	}

	return response;
}

async function fetchBookmarkedIds(type: ItemType) {
	const ids = new Set<string>();

	for (let page = 1; ; page++) {
		const response = await request(`${type}?pageNumber=${page}&pageSize=100`);
		const data: PagedResult = await response.json();
		data.items.forEach((item) => ids.add(item.id));

		if (data.items.length === 0 || ids.size >= data.totalCount) return ids;
	}
}

export function getBookmarkedIds(userId: string, type: ItemType) {
	const key = `${userId}:${type}`;
	let ids = cache.get(key);

	if (!ids) {
		ids = fetchBookmarkedIds(type).catch((error) => {
			cache.delete(key); // lỗi thì lần sau tải lại
			throw error;
		});
		cache.set(key, ids);
	}

	return ids;
}

export async function setBookmark(
	userId: string,
	type: ItemType,
	itemId: string,
	bookmarked: boolean,
) {
	await request(`${type}/${itemId}`, bookmarked ? 'POST' : 'DELETE');

	const ids = await cache.get(`${userId}:${type}`);
	if (bookmarked) ids?.add(itemId);
	else ids?.delete(itemId);
}