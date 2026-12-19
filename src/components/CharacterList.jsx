// Відображає сітку карток персонажів, передаючи кожен об'єкт у компонент CharacterCard
import { CharacterCard } from './CharacterCard';

export function CharacterList({ characters }) 
{
  return (
    <section className="grid">
      {characters.map((char) => (
        <CharacterCard key={char.id} character={char} />
      ))}
    </section>
  );

}
