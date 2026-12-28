import { jest } from '@jest/globals';
import { getConnectionToken } from '@nestjs/mongoose';
import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { Types } from 'mongoose';

import { OrderRepository } from '@order/repositories/order.repository';
import { ProductRepository } from '@product/repositories/product.repository';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;
  let orderRepository: OrderRepository;
  let productRepository: ProductRepository;

  const productId = new Types.ObjectId();

  const productMock = {
    _id: productId,
    title: 'iPhone 15',
    description: 'Apple smartphone',
    category: 'smartphones',
    price: 100,
    stock: 10,
    thumbnail: 'iphone.jpg',
  };

  const orderMock = {
    _id: new Types.ObjectId(),
    products: [
      {
        productId: productMock,
        quantity: 2,
        subTotal: 200,
      },
    ],
    total: 200,
    status: 'PENDING',
  };

  const sessionMock = {
    withTransaction: jest.fn<
      (callback: () => Promise<unknown>) => Promise<unknown>
    >((callback) => callback()),

    endSession: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
  };

  const createMocks = () => ({
    orderRepository: {
      createAndPopulate: jest
        .fn<() => Promise<typeof orderMock>>()
        .mockResolvedValue(orderMock),
    },

    productRepository: {
      // პროდუქტის მოძებნის იმიტაცია
      findOne: jest
        .fn<() => Promise<typeof productMock>>()
        .mockResolvedValue(productMock),

      // პროდუქტის მარაგის შემცირების იმიტაცია
      decreaseStock: jest
        .fn<() => Promise<void>>()
        .mockResolvedValue(undefined),
    },

    connection: {
      // Database Connection-იდან ახალი session-ის მიღების იმიტაცია
      startSession: jest
        .fn<() => Promise<typeof sessionMock>>()
        .mockResolvedValue(sessionMock),
    },
  });

  let mocks: ReturnType<typeof createMocks>;

  const createTestingModule = async (): Promise<TestingModule> => {
    mocks = createMocks();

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
            productId: productId.toString(),
            quantity: 2,
          },
        ],
      };

      const result = await service.create(dto);

      expect(result).toEqual({
        id: orderMock._id.toString(),
        products: [
          {
            id: productId.toString(),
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
        productId,
        2,
        sessionMock,
      );

      expect(orderRepository.createAndPopulate).toHaveBeenCalledWith(
        {
          products: [
            {
              productId,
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
