export interface Category {
  id: string;
  name: string;
  type: 'delivery' | 'meetup';
  display_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  brand_id?: string | null;
  name: string;
  description: string;
  image_url: string | null;
  is_in_stock: boolean;
  type: 'delivery' | 'meetup';
  display_order: number;
  fictitious_likes?: number;
  real_likes_count?: number;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  created_at: string;
}

export interface ProductPrice {
  id: string;
  product_id: string;
  quantity: string;
  price: number;
  created_at: string;
}

export interface ShopConfig {
  shopName: string;
  shopDescription: string;
  shopLogo: string;
  shopBanner: string;
  orderManager: string;
  isOpen: boolean;
  isMeetupEnabled: boolean;
  isVerificationEnabled: boolean;
  welcomeMessage: string;
  infoText: string;
  channelUrl: string;
  managerChatId: string;
  adminId: string;
  isAutoBroadcastEnabled: boolean;
  orderDispatchMode: 'private' | 'group';
  deliveryGroupId: string;
  meetupGroupId: string;
  accentColor?: string;
  backgroundImage?: string;
  privateChannelId?: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  brandName?: string;
  priceId: string;
  quantityLabel: string;
  price: number;
  count: number;
}
