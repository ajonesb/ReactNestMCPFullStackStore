import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  Req,
} from "@nestjs/common";
import type { Request } from "express";
import { ProductsService } from "./products.service";
import type { Book } from "./dto/book.dto";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Req() req: Request,
    @Query("q") q?: string,
    @Query("category") category?: string
  ): Book[] {
    return this.productsService.findAll(this.getBaseUrl(req), { q, category });
  }

  @Get(":id")
  findOne(
    @Param("id", ParseIntPipe) id: number,
    @Req() req: Request
  ): Book {
    return this.productsService.findOne(id, this.getBaseUrl(req));
  }

  private getBaseUrl(req: Request): string {
    return `${req.protocol}://${req.get("host")}`;
  }
}
