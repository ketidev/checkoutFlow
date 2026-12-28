import { jest } from '@jest/globals';
import { getConnectionToken } from '@nestjs/mongoose';
import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';

import { OrderRepository } from '@order/repositories/order.repository';
import { ProductRepository } from '@product/repositories/product.repository';

import {
  createOrderMock,
  createProductMock,
  createRepositoryMocks,
  createSessionMock,
} from '@order/services/mock/order.mock';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;
  let orderRepository: OrderRepository;
  let productRepository: ProductRepository;

  const productMock = createProductMock();
  const orderMock = createOrderMock(productMock);
  const sessionMock = createSessionMock();

  const mocks = createRepositoryMocks(productMock, orderMock, sessionMock);

  const createTestingModule = async (): Promise<TestingModule> => {
    return Test.createTestingModule({
      providers: [
        OrderService,
        {
          provide: OrderRepository,
          useValue: mocks.orderRepository,
        },
        {
          provide: ProductRepository,
          useValue: mocks.productRepository,
        },
        {
          provide: getConnectionToken(),
          useValue: mocks.connection,
        },
      ],
    }).compile();
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module = await createTestingModule();

    service = module.get<OrderService>(OrderService);
    orderRepository = module.get<OrderRepository>(OrderRepository);
    productRepository = module.get<ProductRepository>(ProductRepository);
  });

  describe('create', () => {
    it('should create an order successfully', async () => {
      const dto = {
        products: [
          {
            productId: productMock._id.toString(),
            quantity: 2,
          },
        ],
      };

      const result = await service.create(dto);

      expect(result).toEqual({
        id: orderMock._id.toString(),
        products: [
          {
            id: productMock._id.toString(),
            title: productMock.title,
            description: productMock.description,
            category: productMock.category,
            price: productMock.price,
            stock: productMock.stock,
            thumbnail: productMock.thumbnail,
            quantity: 2,
            subTotal: 200,
          },
        ],
        total: 200,
        status: 'PENDING',
      });

      expect(productRepository.findOne).toHaveBeenCalledTimes(1);

      expect(productRepository.decreaseStock).toHaveBeenCalledWith(
        productMock._id,
        2,
        sessionMock,
      );

      expect(orderRepository.createAndPopulate).toHaveBeenCalledWith(
        {
          products: [
            {
              productId: productMock._id,
              quantity: 2,
              subTotal: 200,
            },
          ],
          total: 200,
        },
        sessionMock,
      );

      expect(sessionMock.withTransaction).toHaveBeenCalledTimes(1);
      expect(sessionMock.endSession).toHaveBeenCalledTimes(1);
    });
  });
});
