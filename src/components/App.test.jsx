// Тести компонентів із моком API: завантаження, пошук, фільтр, пагінація, порожній результат і помилка мережі
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { fetchCharacters } from '../api/characters';

vi.mock('../api/characters', () => ({
  fetchCharacters: vi.fn(),
}));

const mockResponse = 
{
  info: { count: 40, pages: 2, next: 'page=2', prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/rick.png',
    },
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/morty.png',
    },
  ],
};

describe('App', () => 
    {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('показує індикатор завантаження, а потім картки персонажів', async () => 
    {
    fetchCharacters.mockResolvedValueOnce(mockResponse);
    render(<App />);

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження...');

    const cards = await screen.findAllByRole('article');
    expect(cards).toHaveLength(2);
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('запускає запит із параметром name після кліку на «Знайти»', async () => 
    {
    const user = userEvent.setup();
    fetchCharacters.mockResolvedValue(mockResponse);
    render(<App />);

    await screen.findAllByRole('article');

    const input = screen.getByLabelText("Пошук за ім'ям");
    await user.type(input, 'Rick');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith({
        name: 'Rick',
        status: '',
        page: 1,
      });
    });
  });

  it('оновлює список при зміні фільтра за статусом', async () => 
    {
    const user = userEvent.setup();
    fetchCharacters.mockResolvedValue(mockResponse);
    render(<App />);

    await screen.findAllByRole('article');

    const select = screen.getByLabelText('Статус');
    await user.selectOptions(select, 'dead');

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith({
        name: '',
        status: 'dead',
        page: 1,
      });
    });
  });

  it('блокує «Назад» на першій сторінці та переходить на другу після кліку на «Вперед»', async () => 
    {
    const user = userEvent.setup();
    fetchCharacters.mockResolvedValue(mockResponse);
    render(<App />);

    await screen.findAllByRole('article');

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Вперед' }));

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenLastCalledWith({
        name: '',
        status: '',
        page: 2,
      });
    });
  });

  it('показує повідомлення для порожнього результату', async () =>
     {
    fetchCharacters.mockResolvedValueOnce({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
    render(<App />);

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument();
  });

  it('показує role="alert" при помилці мережі та повторює запит', async () =>
     {
    const user = userEvent.setup();
    fetchCharacters
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(mockResponse);

    render(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Повторити' }));

    const cards = await screen.findAllByRole('article');
    expect(cards).toHaveLength(2);
    expect(fetchCharacters).toHaveBeenCalledTimes(2);
  });
});
