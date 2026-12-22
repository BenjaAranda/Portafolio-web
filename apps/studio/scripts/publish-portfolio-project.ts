/**
 * Publishes one case study from seed.projects to Sanity. Pass its slug after "--"
 * (defaults to "portafolio-web"). It uploads texts in both languages, technologies, GitHub and live-site links,
 * and the new screenshots (uploaded as image assets).
 */
import { createReadStream, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { seed } from '../../web/src/lib/seed';
import type { Localized, Project } from '../../web/src/lib/model';

const client = getCliClient({ apiVersion: '2026-03-01' });
const mediaRoot = resolve(process.cwd(), '../web/public');
const slug = process.argv.at(-1)?.match(/^[a-z0-9-]+$/)?.[0] ?? 'portafolio-web';
type Image = NonNullable<Project['image']>;

function localized(value: Localized | null | undefined, type: 'localizedString' | 'localizedText') {
  return value ? { _type: type, es: value.es, en: value.en } : undefined;
}

async function image(value: Image, key?: string) {
  const file = resolve(mediaRoot, value.url.replace(/^\//, ''));
  if (!file.startsWith(mediaRoot) || !existsSync(file)) {
    throw new Error(`No se encontró la imagen: ${value.url}`);
  }
  const asset = await client.assets.upload('image', createReadStream(file), {
    filename: basename(file),
  });
  console.log(`Imagen subida: ${basename(file)}`);
  return {
    _type: 'image',
    ...(key ? { _key: key } : {}),
    asset: { _type: 'reference', _ref: asset._id },
    alt: localized(value.alt, 'localizedString'),
  };
}

async function main() {
  if (!process.env.SANITY_STUDIO_PROJECT_ID) {
    throw new Error('Falta SANITY_STUDIO_PROJECT_ID en apps/studio/.env.local');
  }
  const project = seed.projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`No existe el proyecto ${slug} en seed.ts`);

  const id =
    (await client.fetch<string | null>(
      '*[_type == "project" && slug.current == $slug && !(_id in path("drafts.**"))][0]._id',
      { slug },
    )) ?? `project-${slug}`;

  const fields = {
    title: localized(project.title, 'localizedString'),
    summary: localized(project.summary, 'localizedText'),
    category: localized(project.category, 'localizedString'),
    year: project.year,
    problem: localized(project.problem, 'localizedText'),
    role: localized(project.role, 'localizedText'),
    solution: localized(project.solution, 'localizedText'),
    results: localized(project.results, 'localizedText'),
    lessons: localized(project.lessons, 'localizedText'),
    technologies: project.technologies,
    repository: project.repository,
    demo: project.demo,
    image: project.image ? await image(project.image) : undefined,
    gallery: await Promise.all(
      (project.gallery ?? []).map((item, index) => image(item, `galeria-${index}`)),
    ),
  };

  await client.createIfNotExists({
    _id: id,
    _type: 'project',
    slug: { _type: 'slug', current: slug },
  });
  await client.patch(id).set(fields).commit();
  console.log(`Proyecto actualizado: ${id}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
