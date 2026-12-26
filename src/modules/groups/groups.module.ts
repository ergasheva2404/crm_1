import { Module } from '@nestjs/common';
import { GroupsController } from './groups.controller';
import { GroupsService } from './groups.service';
import { GroupTeacherController } from './group-teacher/group-teacher.controller';
import { GroupTeacherService } from './group-teacher/group-teacher.service';

@Module({
  controllers: [GroupsController, GroupTeacherController],
  providers: [GroupsService, GroupTeacherService]
})
export class GroupsModule {}
