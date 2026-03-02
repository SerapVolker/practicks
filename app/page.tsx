import { Product } from '@/lib/types';
import ProductList from '@/components/ProductList';

const products: Product[] = [
  {
    id: 1,
    name: "Ноутбук MacBook Pro",
    price: 199999,
    category: "Электроника",
    inStock: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300",
    description: "14-дюймовый, чип M3, 16GB RAM"
  },
  {
    id: 2,
    name: "Смартфон iPhone 15",
    price: 119999,
    category: "Электроника",
    inStock: false,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=300",
    description: "6.1-дюймовый дисплей, 128GB"
  },
  {
    id: 3,
    name: "Наушники Sony WH-1000XM5",
    price: 34999,
    category: "Аксессуары",
    inStock: true,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300",
    description: "Беспроводные, шумоподавление"
  },
  {
    id: 4,
    name: "Клавиатура Logitech MX Keys",
    price: 11999,
    category: "Аксессуары",
    inStock: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
    description: "Беспроводная, подсветка"
  },
  {
    id: 5,
    name: "Монитор Samsung 32\"",
    price: 45999,
    category: "Электроника",
    inStock: false,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300",
    description: "4K UHD, изогнутый"
  },
  {
    id: 6,
    name: "Мышь Logitech G Pro",
    price: 8999,
    category: "Аксессуары",
    inStock: true,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300",
    description: "Игровая, беспроводная"
  },
  {
    id: 7,
    name: "Планшет iPad Air",
    price: 69999,
    category: "Электроника",
    inStock: true,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300",
    description: "10.9 дюймов, 64GB"
  },
  {
    id: 8,
    name: "Внешний SSD 1TB",
    price: 12999,
    category: "Хранение",
    inStock: true,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300",
    description: "USB-C, скорость 1000MB/s"
  },
  {
    id: 9,
    name: "Принтер HP LaserJet",
    price: 18999,
    category: "Офис",
    inStock: false,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=300",
    description: "Лазерный, ч/б"
  },
  {
    id: 10,
    name: "Роутер TP-Link Archer",
    price: 7999,
    category: "Сеть",
    inStock: true,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300",
    description: "WiFi 6, гигабитный"
  },
  {
    id: 11,
    name: "Веб-камера Logitech C920",
    price: 8499,
    category: "Аксессуары",
    inStock: true,
    image: "https://images.unsplash.com/photo-1587826084713-0998f932d06d?w=300",
    description: "Full HD, автофокус"
  },
  {
    id: 12,
    name: "Микрофон Blue Yeti",
    price: 14999,
    category: "Аудио",
    inStock: false,
    image: "https://images.unsplash.com/photo-1589499651335-723b76e0d5f5?w=300",
    description: "USB, для подкастов"
  }
];

export default function Home() {
  return (
    <main className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Каталог товаров</h1>
      <ProductList products={products} />
    </main>
  );
}