import { getCliClient } from 'sanity/cli';
import { seed } from '../../web/src/lib/seed';

/**
 * Publishes the reorganized tech stack (seed.skills) to Sanity:
 * updates each group in place, creates the new ones (such as AI) and sets the order.
 * Groups that exist only in Sanity are listed but left untouched.
 */
const client = getCliClient({ apiVersion: '2026-03-01' });

// Spanish titles a group had before, to find it when it was created by hand.
const previousTitles: Record<string, string[]> = {
  automation: ['Automatización de procesos'],
};

type Group = { _id: string; title?: { es?: string } };

async function main() {
  const existing = await client.fetch<Group[]>(
    '*[_type == "skillGroup" && !(_id in path("drafts.**"))]{_id, title}',
  );
  const used = new Set<string>();

  for (const [index, skill] of seed.skills.entries()) {
    const titles = [skill.title.es, ...(previousTitles[skill._id] ?? [])];
    const match =
      existing.find((group) => group._id === `skillGroup-${skill._id}`) ??
      existing.find((group) => !used.has(group._id) && titles.includes(group.title?.es ?? ''));
    const fields = {
      title: { _type: 'localizedString', es: skill.title.es, en: skill.title.en },
      description: skill.description
        ? { _type: 'localizedString', es: skill.description.es, en: skill.description.en }
        : undefined,
      technologies: skill.technologies,
      learning: skill.learning ?? false,
      order: index,
    };
    if (match) {
      used.add(match._id);
      await client.patch(match._id).set(fields).commit();
      console.log(`Updated: ${skill.title.es}`);
    } else {
      await client.create({ _id: `skillGroup-${skill._id}`, _type: 'skillGroup', ...fields });
      console.log(`Created: ${skill.title.es}`);
    }
  }

  for (const group of existing.filter((item) => !used.has(item._id))) {
    console.warn(`Not in the new stack, left as is: ${group.title?.es ?? group._id}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
