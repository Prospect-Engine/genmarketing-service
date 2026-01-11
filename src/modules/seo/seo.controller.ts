/**
 * SEO CONTROLLER
 * ===============
 * REST API endpoints for SEO tools.
 */

import { Controller, Get, Post, Put, Body, Param, Delete, Query } from '@nestjs/common';
import { SeoService } from './seo.service';

@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  // Keyword Research
  @Post('keywords/research')
  async researchKeywords(@Body() data: { query: string; location?: string }) {
    return this.seoService.researchKeywords(data);
  }

  @Get('keywords/tracked')
  async getTrackedKeywords(@Query('workspace_id') workspaceId: string) {
    return this.seoService.getTrackedKeywords(workspaceId);
  }

  @Post('keywords/track')
  async trackKeyword(@Body() data: { keyword: string; workspaceId: string }) {
    return this.seoService.trackKeyword(data);
  }

  @Delete('keywords/:id')
  async untrackKeyword(@Param('id') id: string) {
    return this.seoService.untrackKeyword(id);
  }

  // Content Analysis
  @Post('analyze')
  async analyzeContent(@Body() data: { content: string; targetKeyword?: string }) {
    return this.seoService.analyzeContent(data);
  }

  @Post('analyze/url')
  async analyzeUrl(@Body() data: { url: string }) {
    return this.seoService.analyzeUrl(data.url);
  }

  // Meta Generation
  @Post('meta/generate')
  async generateMeta(@Body() data: { content: string; keyword?: string }) {
    return this.seoService.generateMeta(data);
  }

  // Rank Tracking
  @Get('ranks')
  async getRanks(
    @Query('workspace_id') workspaceId: string,
    @Query('period') period?: string,
  ) {
    return this.seoService.getRanks(workspaceId, period);
  }

  @Get('ranks/history/:keywordId')
  async getRankHistory(@Param('keywordId') keywordId: string) {
    return this.seoService.getRankHistory(keywordId);
  }

  // SEO Dashboard Stats
  @Get('dashboard')
  async getDashboard(@Query('workspace_id') workspaceId: string) {
    return this.seoService.getDashboard(workspaceId);
  }
}
