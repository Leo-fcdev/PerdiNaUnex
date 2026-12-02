import { ImageSourcePropType } from 'react-native';

export type ItemType = 'encontrado' | 'perdido';

export type ItemStatus = 'no_balcao' | 'em_verificacao' | 'procurando' | 'devolvido';

export type Category =
  | 'Eletrônicos'
  | 'Documentos'
  | 'Garrafas'
  | 'Acessórios'
  | 'Chaves'
  | 'Material'
  | 'Roupas'
  | 'Outros';

export interface Item {
  id: string;
  name: string;
  description: string;
  category: Category;
  location: string;
  date: string; // DD/MM/AAAA
  type: ItemType;
  status: ItemStatus;
  image?: ImageSourcePropType | { uri: string };
  pickupLocation?: string;
  contactHint?: string;
  securityQuestion?: string;
  registeredByUser?: boolean;
  createdAt: number;
}

export interface ClaimRequest {
  id: string;
  itemId: string;
  itemName: string;
  itemLocation: string;
  itemType: ItemType;
  requesterName: string;
  requesterContact: string;
  proofDetail: string;
  status: 'em_verificacao' | 'confirmado' | 'recusado';
  createdAtLabel: string;
}

export type ScreenName = 'Home' | 'Search' | 'Register' | 'Details' | 'Requests' | 'DeskPanel';

export interface RouteState {
  name: ScreenName;
  params?: {
    itemId?: string;
    initialType?: ItemType;
    initialCategory?: Category | 'Todos';
    initialQuery?: string;
  };
}
