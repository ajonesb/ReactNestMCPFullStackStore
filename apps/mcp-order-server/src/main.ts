import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.enableShutdownHooks();

  const port = Number(process.env.PORT) || 8081;
  await app.listen(port);
  Logger.log(
    `MCP SSE Server (NestJS) is running on http://localhost:${port}/sse`,
    "Bootstrap"
  );
}

bootstrap();
