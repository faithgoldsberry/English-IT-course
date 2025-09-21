import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { SEMESTER_1Y1 } from '../semester.data';

@Component({
  selector: 'app-lessons',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor],
  templateUrl: './lessons.html',
  styleUrl: './lessons.css',
})
export class LessonsComponent {
  private route = inject(ActivatedRoute);

  // current subject key from URL
  subjectKey = signal<string>('');

  subjectTitle = computed(() => SEMESTER_1Y1[this.subjectKey()]?.title ?? this.subjectKey());
  lessonList = computed(() => SEMESTER_1Y1[this.subjectKey()]?.lessons ?? []);

  constructor() {
    this.route.paramMap.subscribe(pm => this.subjectKey.set(pm.get('subject') ?? ''));
  }
}
