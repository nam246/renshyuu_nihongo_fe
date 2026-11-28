import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import type { Level, Role } from '@/types/types';

interface LoginResponse {
	accessToken: string;
	user: {
		id: string;
		name: string;
		email: string;
		currentLevel: Level;
		username: string;
		role: Role;
		createdAt: string;
		updatedAt: string;
	};
}

export const authOptions: NextAuthOptions = {
	providers: [
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				username: {
					label: 'Username',
					type: 'text',
					placeholder: 'your-username',
				},
				password: {
					label: 'Password',
					type: 'password',
				},
			},
			async authorize(credentials) {
				if (!credentials?.username || !credentials?.password) {
					throw new Error('Username và password là bắt buộc');
				}

				const res = await fetch(`${process.env.API_URL}/auth/login`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						username: credentials.username,
						password: credentials.password,
					}),
				});

				if (res.status === 401) {
					throw new Error('Username hoặc password không đúng');
				}
				if (res.status === 429) {
					throw new Error('Thử quá nhiều lần, vui lòng đợi một chút');
				}
				if (!res.ok) {
					throw new Error('Không thể đăng nhập, thử lại sau');
				}

				const data = (await res.json()) as LoginResponse;

				if (!data.accessToken || !data.user?.id) {
					throw new Error('Phản hồi đăng nhập không hợp lệ');
				}

				return {
					id: String(data.user.id),
					name: data.user.name,
					username: data.user.username,
					email: data.user.email,
					role: data.user.role,
					currentLevel: data.user.currentLevel,
					accessToken: data.accessToken,
					createdAt: data.user.createdAt,
					updatedAt: data.user.updatedAt
				};
			},
		}),
	],
	session: {
		strategy: 'jwt',
		maxAge: 30 * 24 * 60 * 60, // 30 days
	},
	pages: {
		signIn: '/login',
	},
	callbacks: {
		async jwt({ token, user }) {
			// Lần đầu đăng nhập, thêm thông tin user vào token
			if (user) {
				token.id = user.id;
				token.name = user.name;
				token.email = user.email;
				token.username = user.username;
				token.role = user.role;
				token.currentLevel = user.currentLevel;
				token.accessToken = user.accessToken;
				token.createdAt = user.createdAt;
				token.updatedAt = user.updatedAt;
			}
			return token;
		},
		async session({ session, token }) {
			// Thêm thông tin từ token vào session
			if (token && session.user) {
				session.user.id = token.id as string;
				session.user.name = token.name as string;
				session.user.email = token.email as string;
				session.user.username = token.username as string;
				session.user.role = token.role as Role;
				session.user.currentLevel = token.currentLevel as Level;
				session.accessToken = token.accessToken as string;
				session.user.createdAt = token.createdAt;
				session.user.updatedAt = token.updatedAt;
			}
			return session;
		},
	},
	secret: process.env.NEXTAUTH_SECRET,
};
