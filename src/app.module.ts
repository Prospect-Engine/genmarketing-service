/**
 * GENMARKETING APP MODULE
 * =======================
 * Root module for GenMarketing service.
 * Provides AI-powered marketing tools: social media, content, calendar, SEO.
 */

import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AuthMiddleware } from '../../shared';

import { PrismaModule } from './prisma/prisma.module';
import { SocialModule } from './modules/social/social.module';
import { ContentModule } from './modules/content/content.module';
import { CalendarModule } from './modules/calendar/calendar.module';
import { SeoModule } from './modules/seo/seo.module';

@Module({
  imports: [
    PrismaModule,
    SocialModule,
    ContentModule,
    CalendarModule,
    SeoModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Apply auth middleware to all routes
    consumer
      .apply(AuthMiddleware)
      .forRoutes('*');
  }
}
