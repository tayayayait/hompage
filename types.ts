export enum EquipmentType {
    Excavator = '굴삭기',
    Forklift = '지게차',
    Loader = '로더',
    Bulldozer = '불도저'
}

export enum EquipmentStatus {
    Active = '판매중',
    Sold = '판매완료',
    Reserved = '예약중'
}

export interface Equipment {
    id: string;
    title: string;
    type: EquipmentType;
    manufacturer: string;
    modelName: string;
    weightClass: string; 
    year: number;
    hourMeter: number;
    price: number;
    location: string;
    description: string;
    sellerContact: string;
    sellerName: string;
    images: string[];
    tags: string[];
    status: EquipmentStatus;
    createdAt: string;
}

export interface SearchTargets {
    model: boolean;
    company: boolean;
    location: boolean;
}

export interface FilterState {
    searchTerm: string;
    type: string;
    manufacturer: string;
    minPrice: number | '';
    maxPrice: number | '';
    minYear: number | '';
    maxYear: number | '';
    weightClass: string;
    categoryPrimary: string;
    categorySecondary: string;
    searchTargets: SearchTargets;
}

export const MANUFACTURES = ['전체', 'Doosan', 'Volvo', 'Hyundai', 'CAT', 'Kubota', 'Yanmar'];
export const WEIGHT_CLASSES = ['전체', '02 (미니)', '03 (미니)', '06 (표준)', '08 (표준)', '10 (대형)', '14+ (대형)'];
export const TYPES = ['전체', ...Object.values(EquipmentType)];
