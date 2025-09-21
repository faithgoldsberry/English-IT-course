import { Routes } from '@angular/router';

export const routes: Routes = [
  // Home at /
  {
    path: '',
    loadComponent: () =>
      import('./home/home').then(m => m.HomeComponent),
    pathMatch: 'full',
  },

  // First semester
  {
    path: 'semester-1y1',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/semester-1y1/subjects/subjects')
            .then(m => m.SubjectsComponent),
      },
      {
        path: ':subject',
        loadComponent: () =>
          import('./features/semester-1y1/lessons/lessons')
            .then(m => m.LessonsComponent),
      },
      {
        path: ':subject/:slug',
        loadComponent: () =>
          import('./features/semester-1y1/lesson/lesson')
            .then(m => m.LessonComponent),
      },
    ],
  },

  // Fallback
  { path: '**', redirectTo: '' },
];
