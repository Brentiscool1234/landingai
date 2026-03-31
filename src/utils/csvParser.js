import Papa from 'papaparse';

export const REQUIRED_COLUMNS = [
  'product_name',
  'audience_segment',
  'pain_point',
  'desired_outcome',
];

/**
 * Parse a CSV File object and return raw row objects.
 * Resolves with { data: Array<Object>, errors: Array<string> }
 */
export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, '_'),
      complete: (results) => {
        const parseErrors = results.errors.map(
          (e) => `Row ${e.row ?? '?'}: ${e.message}`
        );
        resolve({ data: results.data, parseErrors });
      },
      error: (err) => reject(new Error(err.message)),
    });
  });
}

/**
 * Validate rows for required columns and missing values.
 * Returns { valid: Array, invalid: Array<{ row, index, missingFields }> }
 */
export function validateRows(rows) {
  const valid = [];
  const invalid = [];

  rows.forEach((row, index) => {
    const missingFields = REQUIRED_COLUMNS.filter(
      (col) => !row[col] || String(row[col]).trim() === ''
    );

    if (missingFields.length > 0) {
      invalid.push({ row, index: index + 1, missingFields });
    } else {
      valid.push({ row, index: index + 1 });
    }
  });

  return { valid, invalid };
}
