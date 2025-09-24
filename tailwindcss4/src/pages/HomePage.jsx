import React, { useState } from "react";

const Home = () => {
    const [journal, setJournal] = useState("");
    const [mood, setMood] = useState("");
    const [message, setMessage] = useState("");
    const [emoji, setEmoji] = useState("");
    const handleSubmit = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/mood/mood_checker", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ journal }),
            });
            const data = await res.json();
            setMood(data.mood);
            setMessage(data.message);
            // Map mood to emoji
            switch (data.mood.toLowerCase()) {
                case "happy": setEmoji("😊"); break;
                case "sad": setEmoji("😢"); break;
                case "anxious": setEmoji("😰"); break;
                case "neutral": setEmoji("😐"); break;
                default: setEmoji("🙂");
            }

        } catch (error) {
            console.error("Error:", error);
        }
    };
    return (
        <div style={{ maxWidth: "600px", margin: "auto", textAlign: "center", padding: "50px 20px" }}>
            <h1>Mind Matrix</h1>
            <textarea
                value={journal}
                onChange={(e) => setJournal(e.target.value)}
                placeholder="Write your journal here..."
                rows={8}
                style={{ width: "100%", padding: "10px", fontSize: "16px" }}
            />
            <br />
            <button onClick={handleSubmit} style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px" }}>
                Analyze Mood
            </button>
            {mood && (
                <div style={{ marginTop: "30px" }}>
                    <h2>Mood: {mood} {emoji}</h2>
                    <p>{message}</p>
                </div>
            )}
        </div>
    );
};
export default Home;