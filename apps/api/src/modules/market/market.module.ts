// free signals: https://194-242-56-10.sslip.io/m/gh
import { Module } from '@nestjs/common';
import { CoinGeckoClient } from './coingecko.client.js';
import { MarketController } from './market.controller.js';
import { MarketService } from './market.service.js';
import { InMemoryPriceCache, PRICE_CACHE } from './price-cache.js';

/** Read-only market prices for registered assets. */
@Module({
  controllers: [MarketController],
  providers: [
    MarketService,
    CoinGeckoClient,
    // Replace this provider to use a shared cache.
    { provide: PRICE_CACHE, useFactory: () => new InMemoryPriceCache() },
  ],
  exports: [MarketService],
})
export class MarketModule {}
