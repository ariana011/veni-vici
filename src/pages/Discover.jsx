import { useState } from "react";

export default function Discover({ addToGallery }) {
    const [dog, setDog] = useState(null);
    const apiKey = import.meta.env.VITE_DOG_API_KEY;

    const fetchDog = async () => {
        try {
            const res = await fetch(
                "https://api.thedogapi.com/v1/images/search?has_breeds=1",
                { headers: { "x-api-key": apiKey } }
            );

            const data = await res.json();
            if (!data.length || !data[0].breeds.length) return fetchDog();

            const breed = data[0].breeds[0];
            const dogData = {
                image: data[0].url,
                breed: breed.name,
                origin: breed.origin || "Unknown",
                weight: breed.weight.metric,
                height: breed.height.metric,
                lifespan: breed.life_span,
            };

            setDog(dogData);
            addToGallery(dogData);
        } catch (err) {
            console.error("Error fetching dog image:", err);
        }
    };

    return (
        <div className="discover">
            <button onClick={fetchDog}>Discover 🐶</button>

            {dog && (
                <div className="dog-card">
                    <img src={dog.image} alt={dog.breed} />
                    <h2>{dog.breed}</h2>
                    <p>Origin: {dog.origin}</p>
                    <p>Weight: {dog.weight} kg</p>
                    <p>Height: {dog.height} cm</p>
                    <p>Lifespan: {dog.lifespan}</p>
                </div>
            )}
        </div>
    );
}
















