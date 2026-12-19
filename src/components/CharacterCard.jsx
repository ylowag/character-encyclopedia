// Картка одного персонажа, показує фото, ім'я, перекладений статус і вид
import { formatStatus } from '../utils/formatStatus';

export function CharacterCard({ character }) 
{
  return (
    <article className="card">
      <img src={character.image} alt={character.name} />
      <div className="card-body">
        <h2>{character.name}</h2>
        <p>Статус: {formatStatus(character.status)}</p>
        <p>Вид: {character.species}</p>
      </div>
    </article>
  );
}
