// Форма пошуку за ім'ям за кнопкою Знайти або Enter і випадаючий список фільтра за статусом
import { useState } from 'react';

export function SearchBar({ status, onSearch, onStatusChange }) 
{
  const [text, setText] = useState('');

  function handleSubmit(e) 
  {
    e.preventDefault();
    onSearch(text);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="search-input">Пошук за ім'ям</label>
      <input
        id="search-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="наприклад Rick"
      />
      <button type="submit">Знайти</button>

      <label htmlFor="status-select">Статус</label>
      <select
        id="status-select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="">Усі</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>
    </form>
  );
}
