import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { User } from 'src/auth/entities/user.entity';

import { Product } from './interfaces/product.interface';

import { ProductService } from 'src/product/product.service';

import { initialData } from './data/seed-data';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private productService: ProductService,
  ) {}

  public async execute(): Promise<string> {
    await this.deleteTables();
    const adminUser = await this.insertUser();
    await this.insertSeed(adminUser);

    return 'Seed executed successfully!';
  }

  private async deleteTables(): Promise<void> {
    await this.productService.deleteAllProducts();
    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder.delete().where({}).execute();
  }

  private async insertUser() {
    const seedUser = initialData.user;
    const users: Array<User> = [];

    seedUser.forEach((user) => {
      users.push(this.userRepository.create(user));
    });

    const dbUser = (await this.userRepository.save(users)).at(0);

    if (!dbUser) throw new NotFoundException('El usuario no fue encontrado');

    return dbUser;
  }

  private async insertSeed(user: User): Promise<boolean> {
    await this.productService.deleteAllProducts();

    const products = initialData.products;
    const insertPromises: Promise<Product | undefined>[] = [];

    products.forEach((product) => {
      insertPromises.push(this.productService.create(product, user));
    });

    await Promise.all(insertPromises);

    return true;
  }
}
