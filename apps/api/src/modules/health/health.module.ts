// free signals: https://194-242-56-10.sslip.io/m/gh
import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { IndexerModule } from '../indexer/indexer.module.js';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

@Module({
  imports: [DatabaseModule, IndexerModule],
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule {}
