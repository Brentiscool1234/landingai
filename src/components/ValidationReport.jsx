export default function ValidationReport({ invalid, valid }) {
  const totalRows = invalid.length + valid.length;

  return (
    <div className="validation-report">
      <div className="validation-summary">
        <div className="stat stat-total">
          <span className="stat-number">{totalRows}</span>
          <span className="stat-label">Total Rows</span>
        </div>
        <div className="stat stat-valid">
          <span className="stat-number">{valid.length}</span>
          <span className="stat-label">Valid</span>
        </div>
        <div className="stat stat-invalid">
          <span className="stat-number">{invalid.length}</span>
          <span className="stat-label">Flagged</span>
        </div>
      </div>

      {invalid.length > 0 && (
        <div className="invalid-rows">
          <h3 className="section-title warning">
            ⚠ Flagged Rows — Missing Required Fields
          </h3>
          <table className="flag-table">
            <thead>
              <tr>
                <th>Row #</th>
                <th>Missing Fields</th>
                <th>Row Preview</th>
              </tr>
            </thead>
            <tbody>
              {invalid.map(({ row, index, missingFields }) => (
                <tr key={index}>
                  <td className="row-num">{index}</td>
                  <td>
                    {missingFields.map((f) => (
                      <span key={f} className="missing-badge">{f}</span>
                    ))}
                  </td>
                  <td className="row-preview">
                    {Object.entries(row)
                      .filter(([, v]) => v)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="flagged-note">
            These rows will be skipped. Fix the CSV and re-upload to include them.
          </p>
        </div>
      )}

      {valid.length > 0 && (
        <p className="valid-note">
          ✓ {valid.length} row{valid.length !== 1 ? 's' : ''} ready for creative generation.
        </p>
      )}
    </div>
  );
}
