
async function metro(inputevo) {
    try {

        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(inputevo)}&count=1&language=fr&format=json`
        );

        if (!response.ok) throw new Error("Error " + response.status);

        const datameteo = await response.json();

        if (!datameteo.results || datameteo.results.length === 0) {
            throw new Error("Ville introuvable");
        }

        const ville = datameteo.results[0];


        const weather = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m&timezone=auto`
        );

        if (!weather.ok) throw new Error("Weather API Error");

        const data = await weather.json();


        const C = document.querySelector("#C");
        const city = document.querySelector("#city");

        C.textContent = `${data.current.temperature_2m}°C`;
        city.textContent = `City: ${ville.name}`;
        const temperature = data.current.temperature_2m

        if (temperature > 20) {
            alert("Temperature: " + temperature + "°C\n Température élevée ! Arrosage nécessaire")
        } else {
            alert("Temperature: " + temperature + "°C\n Arrosage non nécessaire pour le moment")
        }
    } catch (error) {
        console.error(error);
    }
}

const villeinput = document.querySelector("#ville");
const btnsearch = document.querySelector("#btnsearch");

btnsearch.addEventListener("click", function () {
    const input = villeinput.value.trim();

    if (input === "") return;

    metro(input);
});
