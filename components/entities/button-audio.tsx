'use client';

import { Volume2 } from "lucide-react";
import { Button } from '@/components/ui/button';

export function ButtonAudio({ word }: { word: string }) {
	const handleSpeak = (text: string) => {
		if ('speechSynthesis' in window) {
			const utterance = new SpeechSynthesisUtterance(text);
			utterance.lang = 'ja-JP';
			speechSynthesis.speak(utterance);
		}
	};
	return (
		<Button variant='secondary' size='icon-sm' onClick={() => handleSpeak(word)}>
			<Volume2 />
		</Button>
	);
}