import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { HealthService } from './services/health.service';

@Module({
  imports: [
    SequelizeModule,
  ],
  providers: [HealthService],
  exports: [HealthService],
})
export class HealthModule {}
