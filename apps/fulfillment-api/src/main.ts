import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const port = Number(process.env.PORT) || 8080;
  await app.listen(port);
  Logger.log(
    `Fulfillment API (NestJS) is running on http://localhost:${port}`,
    "Bootstrap"
  );
}

bootstrap();
