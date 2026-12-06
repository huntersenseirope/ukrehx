// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Module } from '@nestjs/common';
import { ChainService } from './chain.service.js';

/** The one place that creates RPC clients, with addresses and ABIs. */
@Module({
  providers: [ChainService],
  exports: [ChainService],
})
export class ChainModule {}
