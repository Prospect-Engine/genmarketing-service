/**
 * CALENDAR CONTROLLER
 * ====================
 * REST API endpoints for content calendar.
 */

import { Controller, Get, Post, Put, Body, Param, Delete, Query } from '@nestjs/common';
import { CalendarService } from './calendar.service';

@Controller('calendar')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  // Calendar Events
  @Get('events')
  async getEvents(
    @Query('workspace_id') workspaceId: string,
    @Query('start') start: string,
    @Query('end') end: string,
  ) {
    return this.calendarService.getEvents(workspaceId, start, end);
  }

  @Post('events')
  async createEvent(@Body() data: any) {
    return this.calendarService.createEvent(data);
  }

  @Put('events/:id')
  async updateEvent(@Param('id') id: string, @Body() data: any) {
    return this.calendarService.updateEvent(id, data);
  }

  @Delete('events/:id')
  async deleteEvent(@Param('id') id: string) {
    return this.calendarService.deleteEvent(id);
  }

  // Publishing Queue
  @Get('queue')
  async getQueue(@Query('workspace_id') workspaceId: string) {
    return this.calendarService.getQueue(workspaceId);
  }

  @Post('queue/reorder')
  async reorderQueue(@Body() data: { items: string[] }) {
    return this.calendarService.reorderQueue(data.items);
  }

  // Campaigns
  @Get('campaigns')
  async getCampaigns(@Query('workspace_id') workspaceId: string) {
    return this.calendarService.getCampaigns(workspaceId);
  }

  @Post('campaigns')
  async createCampaign(@Body() data: any) {
    return this.calendarService.createCampaign(data);
  }

  @Get('campaigns/:id')
  async getCampaign(@Param('id') id: string) {
    return this.calendarService.getCampaign(id);
  }

  @Put('campaigns/:id')
  async updateCampaign(@Param('id') id: string, @Body() data: any) {
    return this.calendarService.updateCampaign(id, data);
  }

  @Delete('campaigns/:id')
  async deleteCampaign(@Param('id') id: string) {
    return this.calendarService.deleteCampaign(id);
  }
}
