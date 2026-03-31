/**
 * Ad Creative Generator
 *
 * Generates headline, primary_text, and description for each row
 * using template-based copy patterns that rotate for variety.
 */

const HEADLINE_TEMPLATES = [
  ({ product_name, desired_outcome }) =>
    `${desired_outcome} with ${product_name}`,
  ({ product_name, audience_segment }) =>
    `${product_name}: Built for ${audience_segment}`,
  ({ desired_outcome }) => `Finally — ${desired_outcome}`,
  ({ product_name, pain_point }) =>
    `Stop ${pain_point}. Start with ${product_name}.`,
  ({ audience_segment, desired_outcome }) =>
    `${audience_segment}: It's Time to ${desired_outcome}`,
  ({ product_name }) => `Discover What ${product_name} Can Do for You`,
  ({ pain_point, desired_outcome }) =>
    `From "${pain_point}" to "${desired_outcome}"`,
];

const PRIMARY_TEXT_TEMPLATES = [
  ({ audience_segment, pain_point, product_name, desired_outcome }) =>
    `If you're a ${audience_segment} tired of ${pain_point}, ${product_name} was made for you. ` +
    `Join thousands who have already achieved ${desired_outcome} — without the hassle.`,

  ({ audience_segment, pain_point, product_name, desired_outcome }) =>
    `${audience_segment} know the frustration of ${pain_point} all too well. ` +
    `${product_name} changes that. Get the results you deserve and finally reach ${desired_outcome}.`,

  ({ product_name, pain_point, desired_outcome, audience_segment }) =>
    `${product_name} was designed with one goal: help ${audience_segment} overcome ${pain_point} ` +
    `and unlock ${desired_outcome}. Proven. Simple. Effective.`,

  ({ audience_segment, pain_point, product_name, desired_outcome }) =>
    `As a ${audience_segment}, you've dealt with ${pain_point} long enough. ` +
    `${product_name} gives you a clear path to ${desired_outcome}. Start today.`,

  ({ product_name, audience_segment, pain_point, desired_outcome }) =>
    `We built ${product_name} because ${audience_segment} deserved a better answer to ${pain_point}. ` +
    `The outcome? ${desired_outcome} — faster than you'd think possible.`,
];

const DESCRIPTION_TEMPLATES = [
  ({ product_name, desired_outcome }) =>
    `${product_name} — your shortcut to ${desired_outcome}.`,

  ({ pain_point, desired_outcome }) =>
    `Turn ${pain_point} into ${desired_outcome}. See how.`,

  ({ product_name, audience_segment }) =>
    `Trusted by ${audience_segment} everywhere. Try ${product_name} free.`,

  ({ desired_outcome, product_name }) =>
    `${desired_outcome} starts here. Powered by ${product_name}.`,

  ({ pain_point, product_name }) =>
    `Done with ${pain_point}? ${product_name} has the answer.`,
];

function pick(templates, index) {
  return templates[index % templates.length];
}

/**
 * Generate a single ad creative from a validated row.
 * @param {{ row: Object, index: number }} validRow
 * @returns {Object} JSON creative
 */
export function generateCreative(validRow) {
  const { row, index } = validRow;

  const clean = {
    product_name: String(row.product_name).trim(),
    audience_segment: String(row.audience_segment).trim(),
    pain_point: String(row.pain_point).trim(),
    desired_outcome: String(row.desired_outcome).trim(),
  };

  const variation = index - 1; // 0-based for cycling templates

  const headline = pick(HEADLINE_TEMPLATES, variation)(clean);
  const primary_text = pick(PRIMARY_TEXT_TEMPLATES, variation)(clean);
  const description = pick(DESCRIPTION_TEMPLATES, variation)(clean);

  return {
    variation_id: `variation_${index}`,
    source_row: index,
    inputs: {
      product_name: clean.product_name,
      audience_segment: clean.audience_segment,
      pain_point: clean.pain_point,
      desired_outcome: clean.desired_outcome,
    },
    creative: {
      headline,
      primary_text,
      description,
    },
    generated_at: new Date().toISOString(),
  };
}

/**
 * Generate creatives for all valid rows.
 * @param {Array<{ row: Object, index: number }>} validRows
 * @returns {Array<Object>}
 */
export function generateAllCreatives(validRows) {
  return validRows.map(generateCreative);
}
