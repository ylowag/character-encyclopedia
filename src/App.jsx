// Головний компонент: керує станом (пошук, фільтр, пагінація, завантаження, помилка) і рендерить інтерфейс
import { useEffect, useState } from 'react';
import { fetchCharacters } from './api/characters';
import { SearchBar } from './components/SearchBar';
import { CharacterList } from './components/CharacterList';
import { Pagination } from './components/Pagination';
import './App.css';

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadCharacters(nextName, nextStatus, nextPage) {
    setLoading(true);
    setError(false);

    try {
      const data = await fetchCharacters({
        name: nextName,
        status: nextStatus,
        page: nextPage,
      });
      setCharacters(data.results);
      setTotalPages(data.info.pages);
    } catch {
      setError(true);
      setCharacters([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCharacters('', '', 1);
  }, []);

  function handleSearch(value) {
    setName(value);
    setPage(1);
    loadCharacters(value, status, 1);
  }

  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
    loadCharacters(name, value, 1);
  }

  function handlePageChange(nextPage) {
    setPage(nextPage);
    loadCharacters(name, status, nextPage);
  }

  return (
    <main className="app">
      <h1>Енциклопедія персонажів</h1>

      <SearchBar
        status={status}
        onSearch={handleSearch}
        onStatusChange={handleStatusChange}
      />

      {loading && <p role="status">Завантаження...</p>}

      {!loading && error && (
        <div role="alert" className="error-box">
          <p>Не вдалося завантажити персонажів.</p>
          <button onClick={() => loadCharacters(name, status, page)}>
            Повторити
          </button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <p>Нічого не знайдено</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterList characters={characters} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </main>
  );
}
