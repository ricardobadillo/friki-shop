import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';

import { SeedController } from './seed.controller';

import { AuthModule } from '../auth/auth.module';
import { ProductModule } from 'src/product/product.module';

import { SeedService } from './seed.service';

@Module({
  controllers: [SeedController],
  imports: [
    AuthModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ProductModule,
  ],
  providers: [SeedService],
})
export class SeedModule {}
