import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { GroupService } from './group.service';

@Controller('group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Get()
  async findAll() {
    return await this.groupService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.groupService.findById(Number(id));
  }

  @Post()
  async create(@Body() createGroupDto: { name: string }) {
    return await this.groupService.create(createGroupDto);
  }
}
