import { Module } from "@nestjs/common";
import { FulfillmentController } from "./fulfillment.controller";
import { FulfillmentService } from "./fulfillment.service";
import { ProductsClientService } from "./products-client.service";

@Module({
  controllers: [FulfillmentController],
  providers: [FulfillmentService, ProductsClientService],
  exports: [FulfillmentService],
})
export class FulfillmentModule {}
