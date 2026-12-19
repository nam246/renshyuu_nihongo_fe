'use client';

import { Volume2 } from "lucide-react";
import { Button } from '@/components/ui/button';
import { ContextMenuItem } from "@/components/ui/context-menu";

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

export function ContextMenuItemAudio({ word }: { word: string }) {
	const handleSpeak = (text: string) => {
		if ('speechSynthesis' in window) {
			const utterance = new SpeechSynthesisUtterance(text);
			utterance.lang = 'ja-JP';
			speechSynthesis.speak(utterance);
		}
	};
	return (
		<ContextMenuItem onClick={() => handleSpeak(word)}>
			<Volume2 />
			Phát âm
		</ContextMenuItem>
	);
}