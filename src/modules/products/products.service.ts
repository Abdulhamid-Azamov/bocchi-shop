import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/entities/product.entity';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { successRes } from '../utils/success-res';
import { Category } from 'src/entities/category.entity';
import { FileService } from '../file/file.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
    private readonly fileService: FileService,
  ) { }

  async create(createProductDto: CreateProductDto) {
    const { categoryId, ...productData } = createProductDto;

    const category = await this.categoryRepository.findOneBy({
      id: categoryId,
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const product = this.productRepository.create(productData);
    product.category = category;

    await this.productRepository.save(product);

    return successRes(product, 'Product successfully created', 201);
  }

  async findAll(categoryId?: number) {
    const query = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.isActive = :isActive', { isActive: true });

    if (categoryId) {
      query.andWhere('product.categoryId = :categoryId', { categoryId });
    }

    const allProduct = await query.getMany();
    return successRes(allProduct);
  }

  async findOne(id: number) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category', 'reviews'],
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return successRes(product);
  }

  async updateUser(
    id: number,
    updateProductDto: UpdateProductDto,
    file?: Express.Multer.File,
  ) {
    const product = await this.productRepository.findOne({ where: { id } })
    if (!product) {
      throw new NotFoundException('Product not found')
    }

    Object.assign(product, updateProductDto);
    
    if (file) {
      const imagePath = await this.fileService.create(file);
      product.imageUrl = imagePath
    }

    if (updateProductDto.price) {
      product.price = updateProductDto.price
    }

    const savedProduct = this.productRepository.save(product)
    return successRes(savedProduct)
  }

  async remove(id: number) {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    await this.productRepository.remove(product);
    return successRes({});
  }
}
