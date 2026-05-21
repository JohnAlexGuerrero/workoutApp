export interface Iexercises {
    id: number;
    name: string;
    target?: string;
    body_part?: string; 
    description?: string;
    instructions?: string;
    difficulty: string;
    muscle_group?: string[]; // secondary muscles
    equipment: string;
    image_url?: string;
    category?: string; 
}
