import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { AdminService } from './admin.service';

import { CreateBookDto }
from '../books/dto/create-book.dto';

import { UpdateBookDto }
from '../books/dto/update-book.dto';

import { JwtAuthGuard }
from '../auth/jwt-auth.guard';

import { RolesGuard }
from '../common/guards/roles.guard';

import { Roles }
from '../common/decorators/roles.decorator';

import { Role }
from '../common/enums/role.enum';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin/books')
export class AdminController {

  constructor(
    private readonly adminService: AdminService,
  ) {}

  @Post()
  create(
    @Body() createBookDto: CreateBookDto,
  ) {
    return this.adminService.create(
      createBookDto,
    );
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,

    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.adminService.update(
      id,
      updateBookDto,
    );
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.adminService.remove(id);
  }
}