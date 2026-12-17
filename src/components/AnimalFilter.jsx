const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

function AnimalFilter() {
  return (
    <ul>
      {animals
        .filter((animal) => animal.startsWith("E"))
        .map((animal) => (
          <li key={animal}>{animal}</li>
        ))}
    </ul>
  );
}

export default AnimalFilter;
