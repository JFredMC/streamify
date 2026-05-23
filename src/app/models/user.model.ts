export interface Profile {
  id: string;
  name: string;
  avatar: string;
  isKid: boolean;
  preferences?: {
    language: string;
    autoplay: boolean;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscription: 'free' | 'premium' | 'premium-ultra';
  watchLimit: number;
  watchLimitMax: number;
  profiles: Profile[];           // ← Nuevo
  activeProfileId: string;       // ← Nuevo
}