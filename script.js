const btn = document.getElementById("btn");
const jokeDisplay = document.getElementById("joke");

const getJoke = async () => {
    jokeDisplay.innerText = "Loading a funny joke... 🔄";

    try {
        const res = await fetch("https://official-joke-api.appspot.com/random_joke");
        
        if (!res.ok) throw new Error("Network response was not ok");
        
        const data = await res.json();

        jokeDisplay.innerHTML = `<strong>${data.setup}</strong> <br><br> <span style="color: #00ff88;">${data.punchline} 🤣</span>`;
        
    } catch (error) {
        console.error("Error:", error);
        jokeDisplay.innerText = "Oops! Failed to fetch joke. Try again!";
    }
};

btn.addEventListener("click", getJoke);
