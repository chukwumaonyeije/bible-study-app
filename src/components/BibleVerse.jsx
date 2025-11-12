import { useState } from 'react';
import './BibleVerse.css';

function BibleVerse() {
  const [verseReference, setVerseReference] = useState('');
  const [verseData, setVerseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchVerse = async () => {
    if (!verseReference.trim()) {
      setError('Please enter a verse reference');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`https://bible-api.com/${encodeURIComponent(verseReference)}`);

      if (!response.ok) {
        throw new Error('Verse not found. Try a format like "John 3:16" or "Psalm 23:1-3"');
      }

      const data = await response.json();
      setVerseData(data);
    } catch (err) {
      setError(err.message);
      setVerseData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchVerse();
    }
  };

  return (
    <div className="bible-verse-container">
      <h1>Bible Study App</h1>
      <p className="subtitle">Search and study Scripture verses</p>

      <div className="search-container">
        <input
          type="text"
          value={verseReference}
          onChange={(e) => setVerseReference(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter verse (e.g., John 3:16)"
          className="verse-input"
        />
        <button onClick={fetchVerse} disabled={loading} className="search-button">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {verseData && (
        <div className="verse-display">
          <h2 className="verse-reference">{verseData.reference}</h2>
          <p className="verse-text">{verseData.text}</p>
          <div className="verse-info">
            <span className="translation">{verseData.translation_name || 'World English Bible'}</span>
          </div>
        </div>
      )}

      {!verseData && !error && (
        <div className="welcome-message">
          <p>Enter a Bible verse reference above to get started</p>
          <p className="examples">Examples: "John 3:16", "Psalm 23", "Romans 8:28-39"</p>
        </div>
      )}
    </div>
  );
}

export default BibleVerse;
