import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const projectsDir = join(process.cwd(), 'src', 'content', 'projects');
const projectFiles = readdirSync(projectsDir).filter((file) => file.endsWith('.md'));

const readProject = (file: string): string => readFileSync(join(projectsDir, file), 'utf8');

const getFrontmatter = (raw: string): string | null => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : null;
};

const frontmatterKeys = ['title', 'description', 'tags', 'role', 'tech', 'links'];

describe('Content collections: proyectos', () => {
  it('contiene al menos un proyecto en Markdown', () => {
    expect(projectFiles.length).toBeGreaterThan(0);
  });

  it.each(projectFiles)('%s declara frontmatter válido', (file) => {
    const raw = readProject(file);
    const frontmatter = getFrontmatter(raw);

    expect(frontmatter, `${file} debe iniciar con un bloque de frontmatter ---`).not.toBeNull();

    for (const key of frontmatterKeys) {
      expect(frontmatter, `${file} debe declarar el campo "${key}"`).toMatch(
        new RegExp(`^${key}:`, 'm')
      );
    }
  });

  it.each(projectFiles)('%s declara al menos un enlace con url y label', (file) => {
    const frontmatter = getFrontmatter(readProject(file)) ?? '';

    expect(frontmatter).toMatch(/^\s*-\s+url:\s*\S+/m);
    expect(frontmatter).toMatch(/^\s+label:\s*\S+/m);
  });

  it.each(projectFiles)('%s conserva las secciones narrativas del sitio', (file) => {
    const raw = readProject(file);

    expect(raw).toMatch(/El Desaf[ií]o/i);
    expect(raw).toMatch(/Mi Soluci[oó]n/i);
    expect(raw).toMatch(/Resultado/i);
  });

  it('no repite títulos entre proyectos', () => {
    const titles = projectFiles
      .map((file) => getFrontmatter(readProject(file)) ?? '')
      .map((frontmatter) => frontmatter.match(/^title:\s*"?(.+?)"?\s*$/m)?.[1])
      .filter((title): title is string => Boolean(title));

    expect(new Set(titles).size).toBe(titles.length);
  });
});
