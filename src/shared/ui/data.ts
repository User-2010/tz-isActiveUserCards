export interface User {
  id: number;
  name: string;
  age: number;
  email: string;
  isActive: boolean;
  avatar?: string;
}

export const users: User[] = [
  {
    id: 1,
    name: 'Алина Смирнова',
    age: 24,
    email: 'alina.smirnova@example.com',
    isActive: true,
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 2,
    name: 'Марк Волков',
    age: 31,
    email: 'mark.volkov@example.com',
    isActive: false,
  },
  {
    id: 3,
    name: 'Дана Нурланова',
    age: 27,
    email: 'dana.nurlanova@example.com',
    isActive: true,
    avatar: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: 4,
    name: 'Илья Морозов',
    age: 19,
    email: 'ilya.morozov@example.com',
    isActive: true,
  },
  {
    id: 5,
    name: 'София Лебедева',
    age: 35,
    email: 'sofia.lebedeva@example.com',
    isActive: false,
    avatar: 'https://i.pravatar.cc/150?img=9',
  },
  {
    id: 6,
    name: 'Тимур Ким',
    age: 29,
    email: 'timur.kim@example.com',
    isActive: true,
  },
];