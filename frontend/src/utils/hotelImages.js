const HOTEL_IMAGES = [
  ['udaipur', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&auto=format&fit=crop&q=85'],
  ['jaipur', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1600&auto=format&fit=crop&q=85'],
  ['goa', 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&auto=format&fit=crop&q=85'],
  ['kochi', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1600&auto=format&fit=crop&q=85'],
  ['mumbai', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&auto=format&fit=crop&q=85']
];

const ROOM_IMAGES = {
  deluxe: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&auto=format&fit=crop&q=85',
  standard: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000&auto=format&fit=crop&q=85',
  suite: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1000&auto=format&fit=crop&q=85'
};

export function getHotelImage(location) {
  const normalized = (location || '').toLowerCase();
  return HOTEL_IMAGES.find(([city]) => normalized.includes(city))?.[1]
    || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&auto=format&fit=crop&q=85';
}

export function getRoomImage(roomType) {
  const type = (roomType || '').toLowerCase();
  if (type.includes('suite') || type.includes('premium')) return ROOM_IMAGES.suite;
  if (type.includes('standard')) return ROOM_IMAGES.standard;
  return ROOM_IMAGES.deluxe;
}
