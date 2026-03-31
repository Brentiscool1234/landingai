import CreativeCard from './CreativeCard';

export default function CreativeGrid({ creatives, onDownload, isExporting }) {
  return (
    <div className="creative-grid-section">
      <div className="grid-header">
        <h2>
          Ad Creatives{' '}
          <span className="count-badge">{creatives.length}</span>
        </h2>
        <button
          className="download-btn"
          onClick={onDownload}
          disabled={isExporting}
        >
          {isExporting ? 'Packaging...' : '⬇ Download ad-creatives.zip'}
        </button>
      </div>

      <p className="grid-subtitle">
        Each variation is saved as a separate JSON file inside{' '}
        <code>ad-creatives/</code> within the zip.
      </p>

      <div className="creative-grid">
        {creatives.map((c) => (
          <CreativeCard key={c.variation_id} creative={c} />
        ))}
      </div>
    </div>
  );
}
