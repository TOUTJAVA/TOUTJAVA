export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface SocialPost {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  seller: User;
  image: string;
  description: string;
}

export interface VpnService {
  id: string;
  provider: string;
  speed: string;
  locations: number;
  price: number;
  rating: number;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received';
  counterparty: string;
  date: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participants: User[];
  messages: Message[];
}

export interface Community {
  id: string;
  name: string;
  description: string;
  type: 'school' | 'business' | 'association';
  members: number;
  image: string;
  location: string;
}
