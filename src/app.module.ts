import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CategoriesController } from './categories/categories.controller';
import { AppService } from './app.service';
import { CategoriesService } from './categories/categories.service';
import { CategoriesRepository } from './categories/categories.repository';
import { PrismaService } from './prisma.service';
import { CategoriesModule } from './categories/categories.module';



@Module({  
  controllers: [AppController, CategoriesController],
  providers: [AppService, CategoriesService, CategoriesRepository, PrismaService],
  imports: [CategoriesModule],
})
export class AppModule {}
