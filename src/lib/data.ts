import type { User, SocialPost, Product, VpnService, Transaction, Conversation, Message, Community } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const users: User[] = [
  { id: '1', name: 'Alice', avatar: findImage('user-avatar-1') },
  { id: '2', name: 'Bob', avatar: findImage('user-avatar-2') },
  { id: '3', name: 'Charlie', avatar: findImage('user-avatar-3') },
  { id: '4', name: 'Diana', avatar: findImage('user-avatar-4') },
];

export const socialPosts: SocialPost[] = [
  {
    id: 'post1',
    author: users[0],
    content: 'Just enjoying a beautiful sunset. Nature is the best artist!',
    image: findImage('social-post-1'),
    timestamp: '2 hours ago',
    likes: 128,
    comments: 12,
  },
  {
    id: 'post2',
    author: users[1],
    content: 'Exploring the city at night. The lights are mesmerizing!',
    image: findImage('social-post-2'),
    timestamp: '5 hours ago',
    likes: 98,
    comments: 5,
  },
  {
    id: 'post3',
    author: users[2],
    content: 'Just deployed my new side project. Check it out! #coding #webdev',
    timestamp: '1 day ago',
    likes: 256,
    comments: 34,
  },
];

export const products: Product[] = [
  { id: 'p1', name: 'Chronograph Watch', price: 250, seller: users[2], image: findImage('product-1'), description: 'A stylish and durable watch for everyday use.' },
  { id: 'p2', name: 'Noise-Cancelling Headphones', price: 180, seller: users[3], image: findImage('product-2'), description: 'Immerse yourself in sound with these high-quality headphones.' },
  { id: 'p3', name: 'Pro Camera Lens', price: 750, seller: users[0], image: findImage('product-3'), description: 'Capture stunning photos with this professional-grade lens.' },
  { id: 'p4', name: 'Vintage Leather Backpack', price: 120, seller: users[1], image: findImage('product-4'), description: 'A classic backpack that combines style and function.' },
  { id: 'p5', name: 'Aero-Boost Running Shoes', price: 95, seller: users[3], image: findImage('product-5'), description: 'Lightweight and comfortable shoes for your daily run.' },
  { id: 'p6', name: '4K Drone', price: 450, seller: users[2], image: findImage('product-6'), description: 'Explore the world from a new perspective with this 4K drone.' },
];

export const vpnServices: VpnService[] = [
  { id: 'vpn1', provider: 'SpeedyVPN', speed: 'Up to 100 Mbps', locations: 50, price: 9.99, rating: 4.8 },
  { id: 'vpn2', provider: 'SecureNet', speed: 'Up to 80 Mbps', locations: 100, price: 8.99, rating: 4.9 },
  { id: 'vpn3', provider: 'GlobalProtect', speed: 'Up to 120 Mbps', locations: 75, price: 12.99, rating: 4.7 },
  { id: 'vpn4', provider: 'PrivacyFirst', speed: 'Up to 90 Mbps', locations: 60, price: 10.99, rating: 4.6 },
];

export const transactions: Transaction[] = [
  { id: 't1', type: 'sent', counterparty: 'Bob', date: '2024-07-20', amount: 50.00, status: 'Completed' },
  { id: 't2', type: 'received', counterparty: 'Charlie', date: '2024-07-19', amount: 120.00, status: 'Completed' },
  { id: 't3', type: 'sent', counterparty: 'Marketplace Seller', date: '2024-07-18', amount: 250.00, status: 'Completed' },
  { id: 't4', type: 'sent', counterparty: 'Diana', date: '2024-07-17', amount: 75.50, status: 'Pending' },
  { id: 't5', type: 'received', counterparty: 'Alice', date: '2024-07-16', amount: 25.00, status: 'Completed' },
];

export const creditPriceHistory = [
  { month: 'Jan', price: 0.045 },
  { month: 'Feb', price: 0.047 },
  { month: 'Mar', price: 0.046 },
  { month: 'Apr', price: 0.051 },
  { month: 'May', price: 0.050 },
  { month: 'Jun', price: 0.053 },
];

export const communities: Community[] = [
  {
    id: 'c1',
    name: 'Lycée Technique de Cotonou',
    description: 'La communauté officielle des élèves et parents du Lycée Technique.',
    type: 'school',
    members: 1250,
    image: findImage('product-1'), // Reusing for mock
    location: 'Cotonou',
  },
  {
    id: 'c2',
    name: 'Bénin Tech Hub',
    description: 'Le point de rencontre des entreprises et startups technologiques au Bénin.',
    type: 'business',
    members: 450,
    image: findImage('product-2'),
    location: 'Abomey-Calavi',
  },
  {
    id: 'c3',
    name: 'Association des Femmes Entrepreneures',
    description: 'Soutenir et promouvoir l entrepreneuriat féminin local.',
    type: 'association',
    members: 890,
    image: findImage('product-4'),
    location: 'Porto-Novo',
  },
];

export const conversations: Conversation[] = [
    {
        id: 'convo1',
        participants: [users[0], users[1]],
        messages: [
            { id: 'msg1', senderId: '1', text: 'Hey Bob, did you see the new drone on the marketplace?', timestamp: '10:00 AM' },
            { id: 'msg2', senderId: '2', text: 'Oh yeah, it looks amazing! Thinking of getting it.', timestamp: '10:01 AM' },
            { id: 'msg3', senderId: '1', text: 'Let me know what you think if you do!', timestamp: '10:02 AM' },
             { id: 'msg4', senderId: '2', text: 'Will do! We should try it out together this weekend.', timestamp: '10:03 AM' },
        ],
    },
    {
        id: 'convo2',
        participants: [users[0], users[2]],
        messages: [
            { id: 'msg5', senderId: '3', text: 'Your sunset picture is stunning!', timestamp: 'Yesterday' },
            { id: 'msg6', senderId: '1', text: 'Thanks, Charlie! It was a beautiful evening.', timestamp: 'Yesterday' },
        ],
    },
     {
        id: 'convo3',
        participants: [users[0], users[3]],
        messages: [
            { id: 'msg7', senderId: '4', text: 'Are you going to the community meetup next week?', timestamp: '2 days ago' },
        ],
    }
];
