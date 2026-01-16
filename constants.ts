import { Farmer, MilletType, Partner } from './types';

export const MOCK_FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: "Rajesh Kumar",
    location: "Jodhpur",
    state: "Rajasthan",
    rating: 4.8,
    verified: true,
    organic: true,
    imageUrl: "https://picsum.photos/200/200?random=1",
    products: [
      {
        id: 'p1',
        type: MilletType.Pearl,
        variety: "Hybrid BK-560",
        grade: "Export A",
        pricePerKg: 35,
        currency: "INR",
        availableQuantity: 50,
        harvestDate: "2023-10-15",
        certifications: ["NPOP Organic", "ISO 22000"],
        imageUrl: "https://picsum.photos/400/300?random=10"
      }
    ]
  },
  {
    id: 'f2',
    name: "Lakshmi Devi",
    location: "Tumkur",
    state: "Karnataka",
    rating: 4.9,
    verified: true,
    organic: false,
    imageUrl: "https://picsum.photos/200/200?random=2",
    products: [
      {
        id: 'p2',
        type: MilletType.Finger,
        variety: "Indaf-8",
        grade: "Export A",
        pricePerKg: 42,
        currency: "INR",
        availableQuantity: 25,
        harvestDate: "2023-11-01",
        certifications: ["Global GAP"],
        imageUrl: "https://picsum.photos/400/300?random=11"
      }
    ]
  },
  {
    id: 'f3',
    name: "Suresh Patil",
    location: "Nashik",
    state: "Maharashtra",
    rating: 4.5,
    verified: false,
    organic: true,
    imageUrl: "https://picsum.photos/200/200?random=3",
    products: [
      {
        id: 'p3',
        type: MilletType.Sorghum,
        variety: "Maldandi",
        grade: "Export B",
        pricePerKg: 28,
        currency: "INR",
        availableQuantity: 100,
        harvestDate: "2023-09-20",
        certifications: ["NPOP Organic"],
        imageUrl: "https://picsum.photos/400/300?random=12"
      }
    ]
  }
];

export const MOCK_PARTNERS: Partner[] = [
  {
    id: 'l1',
    name: "Global Freight Connect",
    type: "Logistics",
    locations: ["Mumbai", "Chennai", "Rotterdam", "Dubai"],
    rating: 4.7,
    logoUrl: "https://picsum.photos/100/100?random=50"
  },
  {
    id: 'i1',
    name: "QualityAssure Labs",
    type: "Inspection",
    locations: ["Delhi", "Hyderabad", "Bangalore"],
    rating: 4.9,
    logoUrl: "https://picsum.photos/100/100?random=51"
  },
  {
    id: 'c1',
    name: "TradeEase Customs",
    type: "Customs",
    locations: ["Mumbai Port", "Mundra Port"],
    rating: 4.5,
    logoUrl: "https://picsum.photos/100/100?random=52"
  }
];