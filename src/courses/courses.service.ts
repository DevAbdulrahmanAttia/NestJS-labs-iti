import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './interfaces/course.interface';

@Injectable()
export class CoursesService {
  private courses: Course[] = [];

  private currentId = 1;

  create(createCourseDto: CreateCourseDto) {
    const course: Course = {
      id: this.currentId++,
      ...createCourseDto,
    };

    this.courses.push(course);

    return course;
  }

  findAll() {
    return this.courses;
  }

  findOne(id: number) {
    return this.courses.find((course) => course.id === id);
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    const course = this.courses.find((course) => course.id === id);

    if (!course) {
      return null;
    }

    Object.assign(course, updateCourseDto);

    return course;
  }

  remove(id: number) {
    const index = this.courses.findIndex((course) => course.id === id);

    if (index === -1) {
      return null;
    }

    return this.courses.splice(index, 1)[0];
  }
}
