import React, { useState } from 'react';
import { ChevronRight, HardHat } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { QuickActions } from './QuickActions';
import { FooterBannerStrip } from './FooterBannerStrip';

const utilityLinks = [
    { label: 'HOME', href: '/' },
    { label: '오시는 길', href: '/sub1_3.html' },
    { label: 'ID/PW찾기', href: '/login3.html' },
    { label: '회원가입', href: '/login2.html' },
    { label: '로그인', href: '/login1.html' }
];

const galleryLinks = [
    { label: '경매 전시', href: '/auction_exhibit.html' },
    { label: '중고 트럭몰', href: 'http://www.024396200.com' }
];

const navItems = [
    {
        id: 'company',
        label: '회사소개',
        children: [
            { label: 'CEO 인사말', href: '/sub1_1.html' },
            { label: '찾아오시는 길', href: '/sub1_3.html' }
        ]
    },
    {
        id: 'equipment',
        label: '중장비',
        children: [
            { label: '굴삭기/어태치먼트', href: '/sub8_1.html?cate_code=100' },
            { label: '덤프트럭/카고', href: '/sub8_1.html?cate_code=101' },
            { label: '지게차/크레인', href: '/sub8_1.html?cate_code=103' }
        ]
    },
    {
        id: 'services',
        label: '서비스',
        children: [
            { label: 'VIP 전용', href: '/vip_v.html' },
            { label: '도난장비 수배', href: '/sub5_4.html' },
            { label: '공지사항', href: '/sub5_2.html' }
        ]
    },
    {
        id: 'community',
        label: '커뮤니티',
        children: [
            { label: '자유게시판', href: '/sub5_3.html' },
            { label: '견적/요청', href: '/sub18_1.html' }
        ]
    }
];

const TopUtilityBar: React.FC = () => (
    <div className="bg-slate-900 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 py-2">
            <div className="flex flex-wrap gap-3">
                {utilityLinks.map(link => (
                    <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                    </a>
                ))}
            </div>
            <div className="hidden md:flex gap-4 uppercase tracking-wide">
                <span>Today 3,525</span>
                <span>Total 12,736,167</span>
            </div>
        </div>
    </div>
);

const MainHeader: React.FC = () => (
    <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-yellow-400 shadow-md">
                    <HardHat className="w-6 h-6 text-slate-900" />
                </div>
                <div>
                    <p className="text-lg font-bold text-slate-900">그린중기</p>
                    <p className="text-xs text-slate-500">중장비 매입·매매 전문</p>
                </div>
            </Link>
            <div className="flex items-center gap-3 flex-wrap">
                {galleryLinks.map(link => (
                    <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="px-4 py-2 rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </div>
    </div>
);

const GlobalNav: React.FC = () => {
    const [activeNav, setActiveNav] = useState<string | null>(null);

    return (
        <nav className="bg-slate-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-3 overflow-x-auto whitespace-nowrap py-3 text-sm font-semibold">
                    {navItems.map(item => (
                        <div
                            key={item.id}
                            className="relative"
                            onMouseEnter={() => setActiveNav(item.id)}
                            onMouseLeave={() => setActiveNav(null)}
                        >
                            <button
                                className="px-4 py-2 rounded-full transition-colors hover:bg-white hover:text-slate-900"
                                type="button"
                                aria-haspopup="true"
                            >
                                {item.label}
                            </button>
                            {activeNav === item.id && item.children && (
                                <div className="absolute left-0 top-full mt-2 min-w-[220px] rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl z-20">
                                    <div className="p-4 space-y-1 text-sm">
                                        {item.children.map(child => (
                                            <a
                                                key={child.label}
                                                href={child.href}
                                                className="block rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors"
                                            >
                                                {child.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const isPDP = location.pathname.startsWith('/product/');

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
            <TopUtilityBar />
            <MainHeader />
            <GlobalNav />

            <main className={`flex-grow ${isPDP ? 'pb-24 md:pb-12' : 'pb-12'}`}>
                {children}
            </main>

            <QuickActions disableMobileBar={isPDP} />
            <FooterBannerStrip />

            <footer className="bg-slate-900 text-slate-400 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <HardHat className="h-6 w-6 text-yellow-400" />
                            <span className="text-xl font-bold text-white">HeavyMarket</span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-sm text-slate-400">
                            대한민국 1등 중장비 직거래 플랫폼.<br/>
                            투명한 가격 정보와 허위매물 없는 깨끗한 거래 문화를 만들어갑니다.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-6">마켓플레이스</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-yellow-400 transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-yellow-400"/> 굴삭기</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-yellow-400"/> 지게차</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-yellow-400"/> 로더</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-yellow-400"/> 어태치먼트</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-6">고객지원</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-yellow-400 transition-colors">고객센터</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors">안전거래 가이드</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors">제휴 문의</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-xs text-center text-slate-500">
                    &copy; 2024 HeavyMarket Inc. All rights reserved. 사업자등록번호: 000-00-00000
                </div>
            </footer>
        </div>
    );
};
