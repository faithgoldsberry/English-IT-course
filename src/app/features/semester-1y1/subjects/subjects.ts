import { Component, computed } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SEMESTER_1Y1, SubjectMeta } from '../semester.data';

type SubjectItem = { key: string; title: string; count: number };

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './subjects.html',
  styleUrl: './subjects.css',
})
export class SubjectsComponent {
  // Optional custom order; set to e.g. ['CommunicationSkillsWorkshop', 'ICTSkillsWorkshop', ...]
  private ORDER: string[] | null = null;

  subjects = computed<SubjectItem[]>(() => {
    // 1) Properly typed entries
    const entries = Object.entries(SEMESTER_1Y1) as [string, SubjectMeta][];

    // 2) Properly typed ordered list
    const ordered: [string, SubjectMeta][] = this.ORDER
      ? this.ORDER
          .filter((k) => k in SEMESTER_1Y1)
          .map((k) => [k, SEMESTER_1Y1[k]!] as [string, SubjectMeta])
      : entries;

    // 3) Map to SubjectItem[]
    return ordered.map(([key, meta]) => ({
      key,
      title: meta.title,
      count: meta.lessons?.length ?? 0,
    }));
  });

  trackByKey = (_: number, s: SubjectItem) => s.key;
}
