'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Level, Source } from '@/types/types';
import Link from 'next/link';

export default function SelectSource() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const updateLevelParams = (level: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('level', level);
        router.replace(`?${params.toString()}`);
    };
    return (
        <Select
            defaultValue={Source.MINNA_NO_NIHONGO_N5}
            onValueChange={(value) => updateLevelParams(value)}
        >
            <SelectTrigger className=''>
                <SelectValue placeholder='Tất cả cấp độ' />
            </SelectTrigger>
            <SelectContent>
                {Object.values(Source).map((src, index) => (
                    <SelectItem key={index} value={src}>
                        {src}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}