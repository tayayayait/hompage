import React, { useState } from 'react';

const promoLinks = [
    { label: 'VVIP 상담', badge: 'NEW', href: '#' },
    { label: '입찰 일정표', badge: '업데이트', href: '#' },
    { label: '방송 경매', badge: 'LIVE', href: '#' },
    { label: '도난 장비 수배', badge: '공고', href: '#' },
];

export const RightRail: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <aside className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">로그인</h3>
                    <span className="text-xs font-semibold text-slate-400">회원전용</span>
                </div>
                <p className="text-sm text-slate-500">
                    예약 매물, 비공개 상담, VIP 리스팅 열람은 로그인 후 이용 가능합니다.
                </p>
                <div className="space-y-2">
                    <button className="w-full rounded-2xl bg-slate-900 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
                        로그인
                    </button>
                    <button className="w-full rounded-2xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
                        회원가입
                    </button>
                </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <button
                    className="flex w-full items-center justify-between px-5 py-4 text-left font-bold text-slate-900 lg:cursor-auto"
                    onClick={() => setIsOpen(prev => !prev)}
                    type="button"
                >
                    VIP 전용 관제
                    <span className="text-xs font-semibold text-slate-400 lg:hidden">
                        {isOpen ? '닫기' : '열기'}
                    </span>
                </button>
                <div className={`${isOpen ? 'block' : 'hidden lg:block'} border-t border-slate-100 px-5 py-4`}>
                    <ul className="space-y-3 text-sm text-slate-600">
                        {promoLinks.map(link => (
                            <li key={link.label} className="flex items-center justify-between">
                                <a href={link.href} className="text-slate-800 transition hover:text-blue-600">
                                    {link.label}
                                </a>
                                <span className="text-xs font-semibold text-slate-400">{link.badge}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </aside>
    );
};

export default RightRail;
