import React, { useEffect, useState } from 'react';
import { Award, Truck, ShieldCheck, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroItem {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    ctaLabel: string;
    tag: string;
}

const HEROES: HeroItem[] = [
    {
        id: 'vip',
        title: 'VVIP 매물 컬렉션',
        subtitle: 'A+급 직거래 장비만 선별',
        description: '주 2회 갱신되는 VIP 리스팅은 검증된 딜러만 등록하며, 경매 전시/실시간 상담 모두 빠르게 대응합니다.',
        ctaLabel: 'VVIP 보기',
        tag: '검증 완료'
    },
    {
        id: 'auction',
        title: '경매 전시 일정',
        subtitle: '가장 빠른 입찰 정보',
        description: '주간 경매 스케줄과 출품 장비를 미리 확인하고 관심 장비를 찜해주세요. 예약 입찰도 지원합니다.',
        ctaLabel: '경매 일정',
        tag: '경매'
    },
    {
        id: 'service',
        title: '무역·수출 전문 상담',
        subtitle: '설치부터 통관까지 원스톱',
        description: '해외 거래에 필요한 서류, 선적, 통관 가이드까지 담당 매니저가 밀착 지원하며, 시세 리포트도 제공합니다.',
        ctaLabel: '상담 예약',
        tag: '수출 지원'
    }
];

const ICONS = [Award, Truck, ShieldCheck, Calendar];

export const HeroCarousel: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % HEROES.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleSelect = (direction: 'next' | 'prev') => {
        setActiveIndex(prev => {
            if (direction === 'next') {
                return (prev + 1) % HEROES.length;
            }
            return (prev - 1 + HEROES.length) % HEROES.length;
        });
    };

    const TouchIcon = ICONS[activeIndex % ICONS.length];

    return (
        <section
            className="relative overflow-hidden rounded-3xl border border-slate-900/80 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-2xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                        <TouchIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-slate-300">{HEROES[activeIndex].tag}</p>
                        <h2 className="text-2xl font-bold leading-tight">{HEROES[activeIndex].title}</h2>
                        <p className="text-sm text-slate-300">{HEROES[activeIndex].subtitle}</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-sm text-slate-200 md:text-right">{HEROES[activeIndex].description}</p>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            className="rounded-full border border-white/30 px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white hover:text-slate-900"
                        >
                            {HEROES[activeIndex].ctaLabel}
                        </button>
                        <div className="flex items-center gap-2 text-white/60">
                            <span className="text-xs tracking-widest">
                                {`${activeIndex + 1}/${HEROES.length}`}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-white/70">
                <button
                    type="button"
                    onClick={() => handleSelect('prev')}
                    className="rounded-full border border-white/40 p-2 transition hover:bg-white hover:text-slate-900"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-2">
                    {HEROES.map((hero, index) => (
                        <button
                            key={hero.id}
                            type="button"
                            className={`h-2 w-10 rounded-full transition-all ${index === activeIndex ? 'bg-white' : 'bg-white/30'}`}
                            onClick={() => setActiveIndex(index)}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    onClick={() => handleSelect('next')}
                    className="rounded-full border border-white/40 p-2 transition hover:bg-white hover:text-slate-900"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </section>
    );
};

export default HeroCarousel;
