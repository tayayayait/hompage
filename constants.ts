import { Equipment, EquipmentStatus, EquipmentType } from './types';

// Utility to format currency in Korean style (e.g., 3,500만 원)
export const formatKoreanCurrency = (price: number): string => {
    if (price >= 100000000) {
        const uk = Math.floor(price / 100000000);
        const remainder = Math.floor((price % 100000000) / 10000);
        return remainder > 0 
            ? `${uk}억 ${remainder.toLocaleString()}만` 
            : `${uk}억`;
    } else {
        return `${(price / 10000).toLocaleString()}만`;
    }
};

export const MOCK_EQUIPMENT: Equipment[] = [
    {
        id: '1',
        title: '두산 DX140W-5 상태 특A급 급매',
        type: EquipmentType.Excavator,
        manufacturer: 'Doosan',
        modelName: 'DX140W-5',
        weightClass: '06 (표준)',
        year: 2019,
        hourMeter: 4500,
        price: 65000000,
        location: '경기 화성시',
        description: '두산 06W 휠굴삭기 관리 상태 최상입니다.\n주기적으로 엔진오일 교환했고, 하부 상태 좋습니다.\n회전 집게 포함 가격이며, 네고 가능합니다. 연락주세요.',
        sellerContact: '010-1234-5678',
        sellerName: '김대표 중기',
        images: [
            'https://picsum.photos/800/600?random=1',
            'https://picsum.photos/800/600?random=2',
            'https://picsum.photos/800/600?random=3'
        ],
        tags: ['회전집게', '후방카메라', '1인신조'],
        status: EquipmentStatus.Active,
        createdAt: '2023-10-15T10:00:00Z'
    },
    {
        id: '2',
        title: '볼보 EC60E 미니 굴삭기 (가동시간 짧음)',
        type: EquipmentType.Excavator,
        manufacturer: 'Volvo',
        modelName: 'EC60E',
        weightClass: '02 (미니)',
        year: 2021,
        hourMeter: 1200,
        price: 42000000,
        location: '경북 대구',
        description: '조경용으로만 사용하여 상태가 신차급입니다.\n트랙 상태 90% 이상이며, 바로 현장 투입 가능합니다.\n어태치먼트 풀세트 포함입니다.',
        sellerContact: '010-9876-5432',
        sellerName: '대구종합기계',
        images: [
            'https://picsum.photos/800/600?random=4',
            'https://picsum.photos/800/600?random=5'
        ],
        tags: ['고무트랙', '퀵커플러', '조경용'],
        status: EquipmentStatus.Active,
        createdAt: '2023-10-18T14:30:00Z'
    },
    {
        id: '3',
        title: '현대 HW145 휠 굴삭기 팝니다',
        type: EquipmentType.Excavator,
        manufacturer: 'Hyundai',
        modelName: 'HW145',
        weightClass: '06 (표준)',
        year: 2017,
        hourMeter: 8200,
        price: 55000000,
        location: '충남 천안',
        description: '현장 정리로 인해 급매합니다.\n유압 펌프 지난달 수리 완료했습니다.\n브레이커 라인 살아있습니다. 쿨거래 시 화물비 지원.',
        sellerContact: '010-5555-5555',
        sellerName: '천안건설',
        images: [
            'https://picsum.photos/800/600?random=6'
        ],
        tags: ['브레이커라인', '타이어교체요망'],
        status: EquipmentStatus.Reserved,
        createdAt: '2023-10-10T09:00:00Z'
    },
    {
        id: '4',
        title: 'CAT 320 GC 대형 굴삭기',
        type: EquipmentType.Excavator,
        manufacturer: 'CAT',
        modelName: '320 GC',
        weightClass: '10 (대형)',
        year: 2020,
        hourMeter: 3500,
        price: 110000000,
        location: '부산 신항',
        description: '토목 현장에서 사용하던 장비입니다.\n힘 좋고 연비 효율적입니다.\n캐터필러 정품 관리 이력 있습니다.',
        sellerContact: '010-1111-2222',
        sellerName: '부산항만물류',
        images: [
            'https://picsum.photos/800/600?random=7',
            'https://picsum.photos/800/600?random=8'
        ],
        tags: ['버켓세트', 'GPS장착'],
        status: EquipmentStatus.Active,
        createdAt: '2023-10-20T11:20:00Z'
    },
    {
        id: '5',
        title: '두산 D30S-5 3톤 지게차',
        type: EquipmentType.Forklift,
        manufacturer: 'Doosan',
        modelName: 'D30S-5',
        weightClass: '3톤',
        year: 2015,
        hourMeter: 6000,
        price: 15000000,
        location: '인천 남동공단',
        description: '디젤 지게차입니다. 시동 일발입니다.\n타이어 최근 4짝 모두 교체했습니다.\n사이드 시프트 기능 있습니다.',
        sellerContact: '010-3333-4444',
        sellerName: '인천창고관리',
        images: [
            'https://picsum.photos/800/600?random=9'
        ],
        tags: ['사이드시프트', '통타이어'],
        status: EquipmentStatus.Sold,
        createdAt: '2023-09-01T10:00:00Z'
    },
    {
        id: '6',
        title: '구보다 U17 미니 굴삭기',
        type: EquipmentType.Excavator,
        manufacturer: 'Kubota',
        modelName: 'U17',
        weightClass: '017',
        year: 2022,
        hourMeter: 500,
        price: 28000000,
        location: '서울 강남',
        description: '철거 현장에서 사용하려다 현장이 취소되어 판매합니다.\n신차와 다름없는 상태입니다.\n가변 트랙 기능 정상 작동합니다.',
        sellerContact: '010-7777-8888',
        sellerName: '도심건설',
        images: [
            'https://picsum.photos/800/600?random=10'
        ],
        tags: ['가변트랙', '풀세트'],
        status: EquipmentStatus.Active,
        createdAt: '2023-10-21T16:45:00Z'
    }
];