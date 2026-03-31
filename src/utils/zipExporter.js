import JSZip from 'jszip';

/**
 * Package an array of creatives into a zip file with the structure:
 *   ad-creatives/
 *     variation_1.json
 *     variation_2.json
 *     ...
 *
 * Also writes a manifest.json with all creatives combined.
 *
 * @param {Array<Object>} creatives
 * @returns {Promise<Blob>} zip blob
 */
export async function exportToZip(creatives) {
  const zip = new JSZip();
  const folder = zip.folder('ad-creatives');

  creatives.forEach((creative) => {
    const filename = `${creative.variation_id}.json`;
    folder.file(filename, JSON.stringify(creative, null, 2));
  });

  // Include a combined manifest for convenience
  folder.file(
    'manifest.json',
    JSON.stringify(
      {
        total: creatives.length,
        generated_at: new Date().toISOString(),
        variations: creatives.map((c) => ({
          variation_id: c.variation_id,
          product_name: c.inputs.product_name,
          headline: c.creative.headline,
        })),
      },
      null,
      2
    )
  );

  return zip.generateAsync({ type: 'blob' });
}

/**
 * Trigger a browser download of a Blob.
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
