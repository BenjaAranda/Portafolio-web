import { getCliClient } from 'sanity/cli';
import { seed } from '../../web/src/lib/seed';

/**
 * Adds the short ES/EN description of each seeded certification to Sanity.
 * Existing descriptions edited in the Studio are kept (setIfMissing).
 */
const client = getCliClient({ apiVersion: '2026-03-01' });

async function main() {
  for (const credential of seed.certifications) {
    if (!credential.description) continue;
    const id = `certification-${credential._id}`;
    if (!(await client.getDocument(id))) {
      console.warn(`Skipped (not in Sanity): ${credential.title}`);
      continue;
    }
    await client
      .patch(id)
      .setIfMissing({
        description: {
          _type: 'localizedText',
          es: credential.description.es,
          en: credential.description.en,
        },
      })
      .commit();
    console.log(`Description ready: ${credential.title}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
