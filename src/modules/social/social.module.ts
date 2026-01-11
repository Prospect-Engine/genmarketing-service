/**
 * SOCIAL MODULE
 * ==============
 * Handles social media management functionality.
 * - Platform connections (Facebook, Instagram, LinkedIn, Twitter, TikTok)
 * - Post scheduling and publishing
 * - Social analytics
 */

import { Module } from '@nestjs/common';
import { SocialController } from './social.controller';
import { SocialService } from './social.service';

@Module({
  controllers: [SocialController],
  providers: [SocialService],
  exports: [SocialService],
})
export class SocialModule {}
