
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>EchoGuard | Noise Cancellation</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #071522;
    color: white;
    min-height: 100vh;
}

header {
    padding: 25px;
    text-align: center;
    border-bottom: 1px solid #20384a;
}

header h1 {
    color: #37e0c0;
    font-size: 35px;
}

header p {
    color: #a8bac9;
    margin-top: 10px;
}

.container {
    max-width: 900px;
    margin: 35px auto;
    padding: 15px;
}

.card {
    background: #12283a;
    border: 1px solid #25445a;
    border-radius: 15px;
    padding: 28px;
    margin-bottom: 22px;
    text-align: center;
}

h2 {
    color: #37e0c0;
    margin-bottom: 20px;
}

.wave {
    font-size: 55px;
    margin: 20px;
}

.status {
    color: #37e0c0;
    font-size: 20px;
    margin: 20px;
}

button {
    padding: 14px 25px;
    border: none;
    border-radius: 8px;
    margin: 8px;
    background: #37e0c0;
    color: #071522;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
}

button:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.stop {
    background: #f06464;
    color: white;
}

input {
    width: 80%;
    accent-color: #37e0c0;
    margin: 20px;
}

.info {
    color: #a8bac9;
    line-height: 1.8;
}

footer {
    text-align: center;
    color: #8194a5;
    padding: 25px;
}
</style>
</head>

<body>

<header>
    <h1>🎧 EchoGuard</h1>
    <p>AI-Powered Noise Cancellation System</p>
</header>

<div class="container">

    <div class="card">
        <h2>Audio Control Center</h2>

        <div class="wave">〰️</div>

        <div class="status" id="status">
            System Ready
        </div>

        <button id="start" onclick="startAudio()">
            Start Noise Reduction
        </button>

        <button class="stop" onclick="stopAudio()">
            Stop
        </button>
    </div>

    <div class="card">
        <h2>Noise Reduction Level</h2>

        <p class="info">Adjust the audio filtering strength</p>

        <input
            type="range"
            id="strength"
            min="300"
            max="3000"
            value="1000"
            oninput="changeFilter()"
        >

        <p id="filterValue">1000 Hz</p>
    </div>

    <div class="card">
        <h2>How EchoGuard Works</h2>

        <p class="info">
            1. Captures audio through the microphone.<br>
            2. Processes sound using a digital audio filter.<br>
            3. Reduces some unwanted low-frequency background noise.<br>
            4. Plays the processed audio through headphones.
        </p>
    </div>

</div>

<footer>
    EchoGuard © 2026 | Smart Environment Project
</footer>

<script>

let audioContext;
let microphone;
let filter;
let stream;
let source;
let gain;

async function startAudio() {

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        audioContext = new AudioContext();

        await audioContext.resume();

        source = audioContext.createMediaStreamSource(stream);

        filter = audioContext.createBiquadFilter();

        filter.type = "highpass";

        filter.frequency.value =
            document.getElementById("strength").value;

        filter.Q.value = 0.7;

        gain = audioContext.createGain();

        gain.gain.value = 0.8;

        source.connect(filter);

        filter.connect(gain);

        gain.connect(audioContext.destination);

        document.getElementById("status").innerText =
            "🟢 Noise Reduction Active";

        document.getElementById("start").disabled = true;

    } catch (error) {

        alert("Microphone permission required!");

        console.error(error);

    }
}

function changeFilter() {

    let value = document.getElementById("strength").value;

    document.getElementById("filterValue").innerText =
        value + " Hz";

    if (filter) {
        filter.frequency.setTargetAtTime(
            value,
            audioContext.currentTime,
            0.1
        );
    }
}

function stopAudio() {

    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }

    if (audioContext) {
        audioContext.close();
    }

    audioContext = null;
    stream = null;
    filter = null;

    document.getElementById("status").innerText =
        "System Stopped";

    document.getElementById("start").disabled = false;
}

</script>

</body>
</html>
