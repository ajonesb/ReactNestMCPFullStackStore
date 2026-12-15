import { Test } from "@nestjs/testing";
import type { Request } from "express";
import { ProductsController } from "./products.controller";
import { ProductsService } from "./products.service";

describe("ProductsController", () => {
  let controller: ProductsController;
  let service: ProductsService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = moduleRef.get(ProductsController);
    service = moduleRef.get(ProductsService);
  });

  it("delegates GET /products to ProductsService with request base URL", () => {
    const spy = jest.spyOn(service, "findAll");
    const mockReq = {
      protocol: "http",
      get: jest.fn().mockReturnValue("127.0.0.1:8082"),
    } as unknown as Request;

    const result = controller.findAll(mockReq);

    expect(spy).toHaveBeenCalledWith("http://127.0.0.1:8082");
    expect(result).toHaveLength(9);
  });
});
