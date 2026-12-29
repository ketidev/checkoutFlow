import { jest } from '@jest/globals';
import { Types } from 'mongoose';

export const createProductMock = () => ({
  _id: new Types.ObjectId(),
  title: 'iPhone 15',
  description: 'Apple smartphone',
  price: 100,
  stock: 10,
  image: {
    filename: 'iphone.jpg',
    originalName: 'iphone.jpg',
    path: '/uploads/products/iphone.jpg',
  },
});

export const createOrderMock = (
  product: ReturnType<typeof createProductMock>,
) => ({
  _id: new Types.ObjectId(),
  products: [
    {
      productId: product,
      quantity: 2,
      subTotal: 200,
    },
  ],
  total: 200,
  status: 'PENDING',
});

export const createSessionMock = () => ({
  withTransaction: jest.fn<
    (callback: () => Promise<unknown>) => Promise<unknown>
  >((callback) => callback()),

  endSession: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
});

export const createRepositoryMocks = (
  product: ReturnType<typeof createProductMock>,
  order: ReturnType<typeof createOrderMock>,
  session: ReturnType<typeof createSessionMock>,
) => ({
  orderRepository: {
    createAndPopulate: jest
      .fn<() => Promise<typeof order>>()
      .mockResolvedValue(order),
  },

  productRepository: {
    findOne: jest
      .fn<() => Promise<typeof product>>()
      .mockResolvedValue(product),

    decreaseStock: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
  },

  connection: {
    startSession: jest
      .fn<() => Promise<typeof session>>()
      .mockResolvedValue(session),
  },
});
