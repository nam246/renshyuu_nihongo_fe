'use client';
import { usePathname } from 'next/navigation';
import {
	ArrowRightLeftIcon,
	CalendarClockIcon,
	ChartNoAxesCombinedIcon,
	ChartPieIcon,
	ChartSplineIcon,
	ClipboardListIcon,
	Clock9Icon,
	CrownIcon,
	HashIcon,
	SettingsIcon,
	SquareActivityIcon,
	Undo2Icon,
	UsersIcon,
	Library,
	BookOpenIcon,
	Languages,
	Sparkles,
	Zap,
	Headphones,
} from 'lucide-react';

import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
} from '@/components/ui/sidebar';

import Logo from '@/components/Logo';
import Link from 'next/link';
import { useCurrentUser } from '@/hooks/use-currentUser';

type menuSidebarItem = {
	groupTitle: string;
	groupContent: Array<{ icon: React.ReactElement; title: string; url: string }>;
};

const menusSidebar: menuSidebarItem[] = [
	{
		groupTitle: 'Thư viện',
		groupContent: [
			{
				icon: <BookOpenIcon />,
				title: 'Ngữ pháp',
				url: '/grammar',
			},
			{
				icon: <Library />,
				title: 'Từ vựng',
				url: '/vocabulary',
			},
			{
				icon: <Languages />,
				title: 'Hán tự',
				url: '/kanji',
			},
		],
	},
	{
		groupTitle: 'Luyện tập',
		groupContent: [
			{
				icon: <Sparkles />,
				title: 'Flashcards',
				url: '/flashcards',
			},
			{
				icon: <Zap />,
				title: 'Kiểm tra nhanh',
				url: '/quick-test',
			},
			{
				icon: <ClipboardListIcon />,
				title: 'Bài thi thử (JLPT)',
				url: '/mock-test',
			},
			{
				icon: <Headphones />,
				title: 'Đọc & Nghe',
				url: '/read-and-listen',
			},
		],
	},
];

const loggedMenuSidebar: menuSidebarItem[] = [
	{
		groupTitle: 'Tạo tài nguyên học tập',
		groupContent: [
			{
				icon: <ChartSplineIcon />,
				title: 'Thêm từ vựng',
				url: '/add-vocabulary',
			},
			{
				icon: <UsersIcon />,
				title: 'Thêm ngữ pháp',
				url: '/add-grammar',
			},
			{
				icon: <ChartPieIcon />,
				title: 'Thêm Hán tự',
				url: '/add-kanji',
			},
			{
				icon: <HashIcon />,
				title: 'Câu hỏi sưu tập',
				url: '/add-question',
			},
			{
				icon: <ArrowRightLeftIcon />,
				title: 'Tạo bài kiểm tra',
				url: '/mock-test-builder',
			},
		],
	},
	{
		groupTitle: 'Profile Overview',
		groupContent: [
			{
				icon: <SquareActivityIcon />,
				title: 'Profile Information',
				url: '/profile',
			},
			{
				icon: <CalendarClockIcon />,
				title: 'Dashboard',
				url: '/dashboard',
			},
			{
				icon: <Undo2Icon />,
				title: 'Hoạt động',
				url: '/activities',
			},
			{
				icon: <SettingsIcon />,
				title: 'Cài đặt',
				url: '/settings',
			},
			// Check Role if Admin
			{
				icon: <UsersIcon />,
				title: 'Quản lý người dùng',
				url: '/user-management',
			},
		],
	},
]

export default function DashBoardSideboardProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathName = usePathname();
	const { user, isAuthenticated, isLoading } = useCurrentUser(false);

	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<Link href='/'>
										<Logo />
									</Link>
								</SidebarMenuItem>
								<SidebarGroupLabel>{'Học tập'}</SidebarGroupLabel>
								<SidebarMenuItem>
									<SidebarMenuButton
										asChild
										isActive={pathName === '/lesson' ? true : false}
									>
										<Link href='/lesson'>
											<ChartNoAxesCombinedIcon />
											<span>Học theo giáo trình</span>
										</Link>
									</SidebarMenuButton>
									{/* <SidebarMenuBadge className='bg-primary/10 rounded-full'>
										5
									</SidebarMenuBadge> */}
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>

					{menusSidebar.map((menu, idx) => (
						<SidebarGroup key={idx}>
							<SidebarGroupLabel>{menu.groupTitle}</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{menu.groupContent.map((content, i) => (
										<SidebarMenuItem key={i}>
											<SidebarMenuButton
												asChild
												isActive={pathName === content.url ? true : false}
											>
												<Link href={content.url}>
													{content.icon}
													<span>{content.title}</span>
												</Link>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					))}

					{isAuthenticated ? loggedMenuSidebar.map((menu, idx) => (
						<SidebarGroup key={idx}>
							<SidebarGroupLabel>{menu.groupTitle}</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{menu.groupContent.map((content, i) => (
										<SidebarMenuItem key={i}>
											<SidebarMenuButton
												asChild
												isActive={pathName === content.url ? true : false}
											>
												<Link href={content.url}>
													{content.icon}
													<span>{content.title}</span>
												</Link>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					)) : <></>}
				</SidebarContent>
			</Sidebar>
			{children}
		</SidebarProvider>
	);
}
