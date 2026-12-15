import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import { join } from "path";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  app.useStaticAssets(join(process.cwd(), "images"));

  const port = Number(process.env.PORT) || 8082;
  await app.listen(port);
  Logger.log(
    `Products API (NestJS) is running on http://localhost:${port}`,
    "Bootstrap"
  );
}

bootstrap();
