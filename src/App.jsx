import { useState } from 'react'
import './App.css'

function App() {
  const [selectedBook, setSelectedBook] = useState('')
  const [selectedChapter, setSelectedChapter] = useState('')

  return (
    <>
      <header>
        <h1>Bible Study App</h1>
        <p>Study the Word of God</p>
      </header>

      <main>
        <div className="card">
          <h2>Select a Book</h2>
          <select
            value={selectedBook}
            onChange={(e) => setSelectedBook(e.target.value)}
          >
            <option value="">-- Choose a book --</option>
            <option value="genesis">Genesis</option>
            <option value="exodus">Exodus</option>
            <option value="matthew">Matthew</option>
            <option value="john">John</option>
            <option value="romans">Romans</option>
          </select>

          {selectedBook && (
            <div style={{ marginTop: '1rem' }}>
              <h3>Select a Chapter</h3>
              <input
                type="number"
                min="1"
                placeholder="Chapter number"
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
              />
            </div>
          )}

          {selectedBook && selectedChapter && (
            <div style={{ marginTop: '1rem' }}>
              <p>Ready to study {selectedBook.charAt(0).toUpperCase() + selectedBook.slice(1)} Chapter {selectedChapter}</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default App
