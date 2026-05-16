const affirmationDisplay = document.getElementById("affirmation-text");

const refreshBtn = document.getElementById("refreshBtn");

const fetchAffirmation = async () => {

    const promptText =
        "Give me a one-sentence inspiring positive affirmation for today.";

    const url =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAE1JYSla-jtxdmUvoGVkYfn4knbK31TCg";

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: promptText
                        }
                    ]
                }
            ]
        })
    };

    try {

        const response = await fetch(url, options);

        const data = await response.json();

        const affirmation =
            data.candidates[0].content.parts[0].text;

        affirmationDisplay.innerText = affirmation;

    } catch (error) {

        console.log(error);

        affirmationDisplay.innerText =
            "You are capable of amazing things!";
    }
};

document.addEventListener("DOMContentLoaded", () => {

    fetchAffirmation();

    refreshBtn.addEventListener("click", fetchAffirmation);

});