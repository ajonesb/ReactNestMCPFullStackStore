import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from "@nestjs/common";
import { FulfillmentService } from "./fulfillment.service";
import type {
  InventoryItemWithDetails,
  Order,
  PurchaseDto,
} from "./dto/fulfillment.dto";

@Controller()
export class FulfillmentController {
  constructor(private readonly fulfillmentService: FulfillmentService) {}

  @Get("inventory")
  getInventory(): Promise<InventoryItemWithDetails[]> {
    return this.fulfillmentService.getInventory();
  }

  @Get("orders")
  getOrders(): Promise<Order[]> {
    return this.fulfillmentService.getOrders();
  }

  @Post("purchase")
  @HttpCode(HttpStatus.OK)
  purchase(@Body() dto: PurchaseDto): Promise<Order> {
    return this.fulfillmentService.purchase(dto);
  }
}
