import { Module } from "@nestjs/common";
import { FulfillmentModule } from "./fulfillment/fulfillment.module";

@Module({
  imports: [FulfillmentModule],
})
export class AppModule {}
