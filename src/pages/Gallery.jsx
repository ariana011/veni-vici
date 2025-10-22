export default function Gallery({ dogs }) {
    return (
        <div className="gallery">
            <h2>📸 Your Gallery</h2>

            {dogs.length === 0 ? (
                <p>No dogs saved yet! Go discover some 🐾</p>
            ) : (
                <div className="gallery-grid">
                    {dogs.map((dog, index) => (
                        <div key={index} className="gallery-item">
                            <img src={dog.image} alt={dog.breed} />
                            <h3>{dog.breed}</h3>
                            <p>Origin: {dog.origin}</p>
                            <p>Weight: {dog.weight} kg</p>
                            <p>Height: {dog.height} cm</p>
                            <p>Lifespan: {dog.lifespan}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}







