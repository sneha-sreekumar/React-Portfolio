export default function Destination() {
  const destinations = [
    { id: 1, name: "Paris", country: "France" },
    { id: 2, name: "Tokyo", country: "Japan" },
    { id: 3, name: "New York", country: "USA" },
    { id: 4, name: "Rome", country: "Italy" },
    { id: 5, name: "Dubai", country: "UAE" },
  ];

  return (
    <>
      <h2>Popular Destinations</h2>
      <h2>Destinations</h2>
      <ul>
        {destinations.map((place) => (
          <li key={place.id}>
            {place.name}, {place.country}
          </li>
        ))}
      </ul>
    </>
  );
}
