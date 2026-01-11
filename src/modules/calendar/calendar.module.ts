/**
 * CALENDAR MODULE
 * ================
 * Handles content calendar and scheduling functionality.
 * - Content planning
 * - Publishing queue
 * - Campaign management
 */

import { Module } from '@nestjs/common';
import { CalendarController } from './calendar.controller';
import { CalendarService } from './calendar.service';

@Module({
  controllers: [CalendarController],
  providers: [CalendarService],
  exports: [CalendarService],
})
export class CalendarModule {}
