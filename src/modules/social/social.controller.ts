/**
 * SOCIAL CONTROLLER
 * ==================
 * REST API endpoints for social media management.
 */

import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { SocialService } from './social.service';

@Controller('social')
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  // Platform Accounts
  @Get('accounts')
  async getAccounts(@Query('workspace_id') workspaceId: string) {
    return this.socialService.getAccounts(workspaceId);
  }

  @Post('accounts/connect')
  async connectAccount(@Body() data: { platform: string; workspaceId: string }) {
    return this.socialService.connectAccount(data.platform, data.workspaceId);
  }

  @Delete('accounts/:id')
  async disconnectAccount(@Param('id') id: string) {
    return this.socialService.disconnectAccount(id);
  }

  // Posts
  @Get('posts')
  async getPosts(
    @Query('workspace_id') workspaceId: string,
    @Query('status') status?: string,
  ) {
    return this.socialService.getPosts(workspaceId, status);
  }

  @Post('posts')
  async createPost(@Body() data: any) {
    return this.socialService.createPost(data);
  }

  @Post('posts/:id/schedule')
  async schedulePost(@Param('id') id: string, @Body() data: { scheduledAt: string }) {
    return this.socialService.schedulePost(id, data.scheduledAt);
  }

  @Post('posts/:id/publish')
  async publishPost(@Param('id') id: string) {
    return this.socialService.publishPost(id);
  }

  @Delete('posts/:id')
  async deletePost(@Param('id') id: string) {
    return this.socialService.deletePost(id);
  }

  // Analytics
  @Get('analytics')
  async getAnalytics(
    @Query('workspace_id') workspaceId: string,
    @Query('period') period?: string,
  ) {
    return this.socialService.getAnalytics(workspaceId, period);
  }
}
