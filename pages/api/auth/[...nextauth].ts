import { PrismaAdapter } from '@next-auth/prisma-adapter'
import NextAuth, { AuthOptions } from 'next-auth'
import prisma from '@/lib/prismadb'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: AuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                cpf: { label: 'cpf', type: 'text'},
                rg: { label: 'rg', type: 'text'},
            },
    
            async authorize(credentials) {
                let user;
            
                if (credentials?.cpf) {
                    user = await prisma.user.findFirst({
                        where: {
                            cpf: credentials.cpf
                        }
                    });
                }
            
                if (!user && credentials?.rg) {
                    user = await prisma.user.findFirst({
                        where: {
                            rg: credentials.rg
                        }
                    });
                }
            
                if (!user) {
                    throw new Error('Usuário não encontrado');
                }
            
                return user;
            }
            
        })    
    ],
    
    pages: {
        signIn: '/',
    },
    debug: process.env.NODE_ENV === 'development',
    session: {
        strategy: "jwt"
    },
    secret: process.env.NEXTAUTH_SECRET,
}

export default NextAuth(authOptions)