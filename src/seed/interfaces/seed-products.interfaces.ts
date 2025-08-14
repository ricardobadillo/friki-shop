import { ValidSizes } from './valid-sizes';
import { ValidTypes } from './valid-types';

export interface SeedProduct {
  description: string;
  gender: 'men' | 'women' | 'kid' | 'unisex';
  images: string[];
  price: number;
  sizes: ValidSizes[];
  slug: string;
  stock: number;
  tags: string[];
  title: string;
  type: ValidTypes;
}
