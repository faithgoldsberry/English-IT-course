import { Component, computed } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SEMESTER_1Y1, SubjectMeta } from '../features/semester-1y1/semester.data';

type SubjectItem = { key: string; title: string };

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent {
  // Build the list from the data source so links are always correct.
  subjects = computed<SubjectItem[]>(() =>
    Object.entries(SEMESTER_1Y1).map(([key, meta]) => ({
      key,
      title: meta.title,
    }))
  );
}
