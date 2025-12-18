import React from 'react';
import { Phone, MessageSquare, Mail } from 'lucide-react';

const quickLinks = [
    { label: '전화 상담', value: '1644-4396', href: 'tel:16444396', icon: Phone },
    { label: '카카오 상담', value: '@그린중기', href: '#', icon: MessageSquare },
    { label: '메일 문의', value: 'green@4396200.com', href: 'mailto:green@4396200.com', icon: Mail }
];

interface Props {
    disableMobileBar?: boolean;
}

export const QuickActions: React.FC<Props> = ({ disableMobileBar }) => {
    return (
        <>
            <div className="fixed left-4 top-32 hidden w-48 flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl lg:flex">
                <p className="text-sm font-bold text-slate-900">빠른 상담</p>
                <ul className="space-y-3 text-sm text-slate-600">
                    {quickLinks.map(({ label, value, href, icon: Icon }) => (
                        <li key={label}>
                            <a href={href} className="flex items-center gap-3 rounded-2xl border border-slate-100 px-3 py-2 transition hover:border-yellow-300">
                                <Icon className="h-4 w-4 text-slate-400" />
                                <div>
                                    <p className="text-xs text-slate-400">{label}</p>
                                    <p className="font-semibold text-slate-900">{value}</p>
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {!disableMobileBar && (
                <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900 px-4 py-4 text-center text-white">
                    <a href="tel:16444396" className="block rounded-2xl bg-yellow-400 py-3 text-sm font-bold text-slate-900 shadow-lg">
                        전화 상담 1644-4396
                    </a>
                </div>
            )}
        </>
    );
};

export default QuickActions;
