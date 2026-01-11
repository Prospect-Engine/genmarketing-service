/**
 * CONTENT CONTROLLER
 * ===================
 * REST API endpoints for AI content generation.
 */

import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { ContentService } from './content.service';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  // AI Generation
  @Post('generate')
  async generateContent(@Body() data: {
    type: string;
    prompt: string;
    tone?: string;
    platform?: string;
    workspaceId: string;
  }) {
    return this.contentService.generateContent(data);
  }

  @Post('generate/hashtags')
  async generateHashtags(@Body() data: { content: string; platform?: string }) {
    return this.contentService.generateHashtags(data);
  }

  @Post('generate/caption')
  async generateCaption(@Body() data: { description: string; tone?: string }) {
    return this.contentService.generateCaption(data);
  }

  @Post('repurpose')
  async repurposeContent(@Body() data: {
    content: string;
    fromPlatform: string;
    toPlatforms: string[];
  }) {
    return this.contentService.repurposeContent(data);
  }

  // Generations History
  @Get('generations')
  async getGenerations(
    @Query('workspace_id') workspaceId: string,
    @Query('type') type?: string,
  ) {
    return this.contentService.getGenerations(workspaceId, type);
  }

  @Get('generations/:id')
  async getGeneration(@Param('id') id: string) {
    return this.contentService.getGeneration(id);
  }

  @Delete('generations/:id')
  async deleteGeneration(@Param('id') id: string) {
    return this.contentService.deleteGeneration(id);
  }

  // Media Library
  @Get('media')
  async getMedia(@Query('workspace_id') workspaceId: string) {
    return this.contentService.getMedia(workspaceId);
  }

  @Post('media/upload')
  async uploadMedia(@Body() data: any) {
    return this.contentService.uploadMedia(data);
  }

  @Delete('media/:id')
  async deleteMedia(@Param('id') id: string) {
    return this.contentService.deleteMedia(id);
  }
}
