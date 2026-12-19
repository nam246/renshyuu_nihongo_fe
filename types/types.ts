export type ResponseData<T> = {
	items: T[];
	totalCount: number;
	pageNumber: number;
	pageSize: number;
	totalPages: number;
};

export type Lesson = {
	id: string;
	lessonNumber: number;
	title?: string;
	subTitle?: string;
	description?: string;
	level: Level;
	source: Source;
	grammars: Grammar[];
	vocabularies: Vocabulary[];
	kanjis: Kanji[];
	createdAt: Date;
	updateAt: Date;
};

export type Vocabulary = {
	id: string;
	word: string;
	romaji: string;
	meaning: string;
	source: Source;
	wordType: WordType;
	level: Level;
	kanjiId: string[];
	examples: Example[];
	mediaId: string[];
	lessonId?: string;
	createdAt: string;
	updatedAt: string;
};

export type Grammar = {
	id: string;
	pattern: string;
	structure: string;
	meaning?: string;
	explanation?: string;
	notes: string;
	source: Source;
	level: Level;
	examples: Example[];
	lessonId?: string;
	createdAt: Date;
	updatedAt: Date;
};

export type Kanji = {
	id: string;
	character: string;
	sinoVi: string;
	onYomi: string[];
	kunYomi: string[];
	meaning: string;
	source: Source;
	level: Level;
	strokeCount?: number;
	examples: Example[];
	lessonId?: string;
	createdAt: string;
	updatedAt: string;
};

export type Example = {
	id: string;
	title: string;
	description: string;
};

export type Flashcard = {
	id: string;
	front: string;
	reading?: string;
	meaning: string;
	example?: string;
	exampleMeaning?: string;
};

export type Deck = {
	id: string;
	title: string;
	description: string;
	level: Level;
	type: 'Vocabulary' | 'Kanji' | 'Grammar';
	count: number;
	cards: Flashcard[];
};

export type AnswerOption = 'a' | 'b' | 'c' | 'd';
export type JLPTSection = '文字・語彙' | '文法' | '読解' | '聴解';

export type Question = {
	id: string;
	question: string;
	description: string;
	options: Record<AnswerOption, string>;
	correctAnswer: AnswerOption;
	explanation?: string;
	difficulty: 'easy' | 'medium' | 'hard';
	questionType: QuestionType;
	level: Level;
	section: JLPTSection;
	mediaUrl?: string;
	year?: number;
	tags?: string[];
};

export enum Level {
	N5 = 'N5',
	N4 = 'N4',
	N3 = 'N3',
	N2 = 'N2',
	N1 = 'N1',
}

export enum Role {
	ADMINISTRATOR,
	USER
}

export enum WordType {
	NOUN = 'Danh từ',
	VERB = 'Động từ',
	I_ADJECTIVE = 'Tính từ đuôi I',
	NA_ADJECTIVE = 'Tính từ đuôi Na',
	ADVERB = 'ADVERB',
	PARTICLE = 'PARTICLE',
	CONJUNCTION = 'CONJUNCTION',
	PRONOUN = 'PRONOUN',
	EXPRESSION = 'EXPRESSION',
	COUNTER = 'COUNTER',
	OTHER = 'OTHER',
}

export enum Source {
	MINNA_NO_NIHONGO_N5 = 'Minna no Nihongo N5',
	MINNA_NO_NIHONGO_N4 = 'Minna no Nihongo N4',
	SOUMATOME = 'Soumatome',
	TRY = 'Try',
	OTHER = 'Other',
}

export enum VocabularyPracticeContent {
	KANJI_READING = 'Cách đọc Kanji',
	HIRAGANA_READING = 'Cách đọc Hiragana',
	WORD_EXPRESSIONS = 'Biểu hiện từ',
	SYNONYMS = 'Từ đồng nghĩa',
}

export enum GrammarPracticeContent {
	GRAMMAR_PATTERNS = 'Dạng ngữ pháp',
	SENTENCE_FORMATION = 'Thành lập câu',
	CONTEXT_GRAMMAR = 'Ngữ pháp theo đoạn văn',
}

export enum ReadingPracticeContent {
	SHORT_PASSAGE = 'Đoạn văn ngắn',
	MEDIUM_PASSAGE = 'Đoạn văn trung bình',
	INFORMATION_SEARCH = 'Tìm thông tin',
}

export enum ListeningContentType {
	TOPIC_COMPREHENSION = 'Nghe hiểu chủ đề',
	MAIN_IDEA_COMPREHENSION = 'Nghe hiểu điểm chính',
	EXPRESSION_COMPREHENSION = 'Nghe hiểu diễn đạt',
	QUICK_RESPONSE = 'Trả lời nhanh',
}

export type Bookmarked = {
	id: string;
	userId: string;
	vocabulary: Vocabulary;
	grammar: Grammar;
	kanji: Kanji;
	createdAt: Date;
};

export enum QuestionType {
	VOCABULARY_CONTEXT_USAGE = 'Điền từ vào văn cảnh (文脈規定)',
	VOCABULARY_SYNONYMS = 'Từ đồng nghĩa (言い換え)',
	VOCABULARY_WORD_USAGE = 'Cách dùng từ (用法)',
	KANJI_READING = 'Cách đọc Hán tự',
	KANJI_WRITING = 'Cách viết Hán tự (表記)',
	GRAMMAR_SELECT = 'Ngữ pháp trong câu',
	GRAMMAR_STAR_ORDER = 'Sắp xếp câu (Dấu sao)',
	GRAMMAR_TEXT_GRAMMAR = 'Ngữ pháp trong đoạn văn',
	READING_SHORT_PASSAGE = 'Đoạn văn ngắn',
	READING_MEDIUM_PASSAGE = 'Đoạn văn trung bình',
	READING_LONG_PASSAGE = 'Đoạn văn dài',
	READING_COMPARISION = 'So sánh đối chiếu',
	READING_INFO_RETRIEVAL = 'Tìm kiếm thông tin',
	LISTENING_TASK_BASED = 'Hiểu yêu cầu (cần làm gì tiếp theo)',
	LISTENING_KEY_POINT = 'Hiểu điểm chính',
	LISTENING_GENERAL_UNDERSTANDING = 'Hiểu khái quát',
	LISTENING_QUICK_RESPONSE = 'Phản xạ nhanh',
	LISTENING_INTEGRATED_COMPREHENSION = 'Hiểu tổng hợp',
}
