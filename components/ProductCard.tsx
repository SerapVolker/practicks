'use client';

import { Product } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const stockStatus = product.inStock ? (
    <Badge className="bg-green-500 hover:bg-green-600">В наличии</Badge>
  ) : (
    <Badge variant="destructive">Нет в наличии</Badge>
  );

  const formattedPrice = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
        {/* Используем обычный img вместо next/image */}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
        />
      </div>
      
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-lg">{product.name}</CardTitle>
          {stockStatus}
        </div>
        <CardDescription>{product.category}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-gray-600 mb-2">{product.description}</p>
        <p className="text-2xl font-bold text-primary">{formattedPrice}</p>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        <Button 
          className="flex-1"
          disabled={!product.inStock}
          variant={product.inStock ? "default" : "outline"}
        >
          {product.inStock ? 'В корзину' : 'Нет в наличии'}
        </Button>
        <Button variant="outline" size="icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </Button>
      </CardFooter>
    </Card>
  );
}