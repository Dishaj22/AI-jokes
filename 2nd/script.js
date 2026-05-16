
//  curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent" \
//   -H 'Content-Type: application/json' \
//    -H 'X-goog-api-key: AIzaSyBi6xjEGruHfOVcdgnOu8HEPiVhDvxPCy0' \
//   -X POST \
//   -d '{
//     "contents": [
//       {
//         "parts": [
//          {
//              "text": "Explain how AI works in a few words"
//           }
//        ]
//        }
//     ]
//   }'
const btn = document.getElementById("btn");
const topic = document.getElementById("topic");
const result = document.getElementById("result");

const generateQuiz = async () => {
    let userTopic = topic.value;

    if (!userTopic) {
        result.innerText = "Please enter a topic.";
        return;
    }

    result.innerText = "Loading...";

    const prompt = `Give me 2 short quiz questions with answers about ${userTopic}`;

    const url =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyDS5WBT_gOZMxftucbd7obzBmY6Gjpdm4M";

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [{ text: prompt }],
                },
            ],
        }),
    };

    try {
        const response = await fetch(url, options);

        const data = await response.json();

        console.log(data);

        const quiz =
            data.candidates?.[0]?.content?.parts?.[0]?.text;

        result.innerText = quiz || "No quiz generated.";
    } catch (error) {
        console.log(error);
        result.innerText = "Failed to fetch quiz.";
    }
};

btn.addEventListener("click", generateQuiz);