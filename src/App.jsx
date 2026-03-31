import { useState } from 'react';
import DropZone from './components/DropZone';
import ValidationReport from './components/ValidationReport';
import CreativeGrid from './components/CreativeGrid';
import { parseCSV, validateRows } from './utils/csvParser';
import { generateAllCreatives } from './utils/creativeGenerator';
import { exportToZip, downloadBlob } from './utils/zipExporter';
import './App.css';

const STAGE = {
  IDLE: 'idle',
  PARSED: 'parsed',
  GENERATED: 'generated',
};

export default function App() {
  const [stage, setStage] = useState(STAGE.IDLE);
  const [fileName, setFileName] = useState('');
  const [parseErrors, setParseErrors] = useState([]);
  const [validRows, setValidRows] = useState([]);
  const [invalidRows, setInvalidRows] = useState([]);
  const [creatives, setCreatives] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState(null);

  const handleFile = async (file) => {
    setError(null);
    setFileName(file.name);
    setStage(STAGE.IDLE);

    try {
      const { data, parseErrors: pErrs } = await parseCSV(file);
      setParseErrors(pErrs);

      if (data.length === 0) {
        setError('The CSV appears to be empty or has no data rows.');
        return;
      }

      const { valid, invalid } = validateRows(data);
      setValidRows(valid);
      setInvalidRows(invalid);
      setStage(STAGE.PARSED);
    } catch (err) {
      setError(`Failed to parse CSV: ${err.message}`);
    }
  };

  const handleGenerate = () => {
    const generated = generateAllCreatives(validRows);
    setCreatives(generated);
    setStage(STAGE.GENERATED);
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      const blob = await exportToZip(creatives);
      downloadBlob(blob, 'ad-creatives.zip');
    } catch (err) {
      setError(`Export failed: ${err.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    setStage(STAGE.IDLE);
    setFileName('');
    setParseErrors([]);
    setValidRows([]);
    setInvalidRows([]);
    setCreatives([]);
    setError(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">Ad Creative Generator</span>
          </div>
          <p className="header-tagline">
            Upload a CSV. Validate. Generate structured ad copy at scale.
          </p>
        </div>
      </header>

      <main className="app-main">
        {/* Step 1 — Upload */}
        <section className="step-section">
          <div className="step-label">
            <span className="step-num">1</span> Upload CSV
          </div>
          <DropZone onFile={handleFile} />

          {fileName && (
            <div className="file-pill">
              <span className="file-icon">📎</span>
              <span>{fileName}</span>
              <button className="reset-btn" onClick={handleReset}>
                ✕ Reset
              </button>
            </div>
          )}

          {parseErrors.length > 0 && (
            <div className="parse-errors">
              <strong>CSV Parse Warnings:</strong>
              <ul>
                {parseErrors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          )}

          {error && <div className="error-banner">⚠ {error}</div>}
        </section>

        {/* Step 2 — Validation */}
        {stage !== STAGE.IDLE && (
          <section className="step-section">
            <div className="step-label">
              <span className="step-num">2</span> Validation Results
            </div>
            <ValidationReport valid={validRows} invalid={invalidRows} />

            {validRows.length > 0 && stage === STAGE.PARSED && (
              <button className="generate-btn" onClick={handleGenerate}>
                Generate {validRows.length} Ad Creative{validRows.length !== 1 ? 's' : ''}
              </button>
            )}

            {validRows.length === 0 && (
              <div className="error-banner">
                No valid rows found. Please fix your CSV and re-upload.
              </div>
            )}
          </section>
        )}

        {/* Step 3 — Creatives */}
        {stage === STAGE.GENERATED && creatives.length > 0 && (
          <section className="step-section">
            <div className="step-label">
              <span className="step-num">3</span> Generated Creatives
            </div>
            <CreativeGrid
              creatives={creatives}
              onDownload={handleDownload}
              isExporting={isExporting}
            />
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Output structure: <code>ad-creatives/variation_N.json</code> per row +{' '}
          <code>manifest.json</code>
        </p>
      </footer>
    </div>
  );
}
