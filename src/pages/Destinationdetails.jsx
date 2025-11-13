import paris from '../assets/paris.jpg'
export default function Destinationdetails() {
  return (
    <>
      <h2>Paris, France</h2>
      <img 
        src={paris}
        alt="Paris" 
        width="400"
      />
      <p>
        Paris is known as the "City of Light" and is famous for its art, fashion, gastronomy, and culture. 
        Its picturesque 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.
      </p>
      <p><strong>Famous Attractions:</strong> Eiffel Tower, Louvre Museum, Notre-Dame Cathedral</p>
    </>
  );
}
