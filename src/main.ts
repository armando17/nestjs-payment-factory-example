import { INestApplication, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap(): Promise<{ port: number }> {
  const app: INestApplication = await NestFactory.create(AppModule, {
    cors: true,
    bodyParser: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina propiedades no definidas en el DTO
      forbidNonWhitelisted: true, // lanza error si envían propiedades extra
      transform: true, // transforma payload a instancia del DTO
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  const configService: ConfigService<any, boolean> = app.get(ConfigService);
  const appConfig: { port: number } = configService.get('app')!;
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 4000);
  return appConfig;
}

void bootstrap().then((appConfig) => {
  Logger.log(`Running in http://localhost:${appConfig.port}`, 'Bootstrap');
});
