import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { SEMESTER_1Y1 } from '../semester.data';

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './lesson.html',
  styleUrl: './lesson.css',
})
export class LessonComponent {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private sanitizer = inject(DomSanitizer);

  subjectKey = signal<string>('');
  slug = signal<string>('');

  subject = computed(() => SEMESTER_1Y1[this.subjectKey()]);
  lessonMeta = computed(() => this.subject()?.lessons.find(l => l.slug === this.slug()));

  content = signal<SafeHtml | null>(null);

  constructor() {
    this.route.paramMap.subscribe(pm => {
      this.subjectKey.set(pm.get('subject') ?? '');
      this.slug.set(pm.get('slug') ?? '');
      this.loadLesson();
    });
  }

  private loadLesson() {
    const file = this.lessonMeta()?.file;
    if (!file) { this.content.set(null); return; }

    this.http.get(file, { responseType: 'text' }).subscribe(raw => {
      const html = this.toCleanLessonHtml(raw);
      this.content.set(this.sanitizer.bypassSecurityTrustHtml(html));
    }, () => this.content.set(null));
  }

  /** Convert the file’s content to simple HTML: headings + paragraphs/lists */
    private toCleanLessonHtml(src: string): string {
    // strip wrappers if present
    let text = src
      .replace(/<!doctype[^>]*>/i, '')
      .replace(/<head[\s\S]*?<\/head>/i, '')
      .replace(/<\/?html[^>]*>/gi, '')
      .replace(/<\/?body[^>]*>/gi, '')
      .trim();

    // If already contains rich HTML, just return (we still rely on CSS)
    if (/<(p|h\d|ul|ol|li|section|article|div)\b/i.test(text)) return text;

    // Split into paragraphs by blank lines; keep single lines too
    const rawLines = text.split(/\r?\n/);
    const lines = rawLines.map(l => l.trim());

    // helpers
    const out: string[] = [];
    const linkify = (s: string) =>
      s.replace(
        /(https?:\/\/[^\s)]+)|((?:www\.)[^\s)]+)/gi,
        (u) => `<a href="${u.startsWith('http') ? u : 'http://' + u}" target="_blank" rel="noopener">${u}</a>`
      );
    const esc = (s: string) =>
      s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

    // heading detection
    const headingLabel = (line: string): string | null => {
      const l = line.toLowerCase();
      if (/summary/.test(l)) return 'Summary';
      if (/overview/.test(l)) return 'Overview';
      if (/topics\s*covered/.test(l)) return 'Topics Covered';
      if (/key\s*objectives?/.test(l)) return 'Key Objectives';
      return null;
    };

    let currentSection: string | null = null;
    let inList = false;
    const endList = () => { if (inList) { out.push('</ul>'); inList = false; } };

    const pushPara = (s: string) => out.push(`<p>${linkify(esc(s))}</p>`);
    const pushKeyVal = (s: string) => {
      const m = s.match(/^(.*?)[—–-]\s*(.*)$/);
      if (m && m[1] && m[2]) {
        out.push(`<p><strong>${esc(m[1].trim())}</strong> — ${linkify(esc(m[2].trim()))}</p>`);
        return true;
      }
      return false;
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // blank line -> paragraph break
      if (!line) { endList(); continue; }

      // headings (emoji/words)
      const h = headingLabel(line.replace(/^[^\w]+/, ''));
      if (h) {
        endList();
        currentSection = h;
        out.push(`<h2>${esc(h)}</h2>`);
        continue;
      }

      // Inside “Topics Covered” or “Key Objectives”, treat each line as a <li>
      if (currentSection === 'Topics Covered' || currentSection === 'Key Objectives') {
        if (!inList) { out.push('<ul>'); inList = true; }
        // lines may be "Label — detail" -> bold label
        const m = line.match(/^(.*?)[—–-]\s*(.*)$/);
        if (m && m[1] && m[2]) {
          out.push(`<li><strong>${esc(m[1].trim())}</strong> — ${linkify(esc(m[2].trim()))}</li>`);
        } else {
          out.push(`<li>${linkify(esc(line))}</li>`);
        }
        continue;
      }

      // Elsewhere: try key–value, else paragraph
      if (!pushKeyVal(line)) {
        pushPara(line);
      }
    }
    endList();

    return out.join('\n');
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
}
