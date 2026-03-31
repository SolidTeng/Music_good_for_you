const songs = [
    { name: "That Girl", file: "song/that_girl.mp3" },
    { name: "Letter", file: "song/letter.mp3" },
    { name: "We Don't Talk Anymore", file: "song/We Don't Talk Anymore - ( TikTok version ) w 303 mINe.mp3" },
    { name: "Let Me Love You ft", file: "song/DJ Snake - Let Me Love You ft. Justin Bieber.mp3" },
    { name: "Love Me Like You Do", file: "song/Ellie Goulding - Love Me Like You Do (Lyrics).mp3" },
    { name: "Impossible", file: "song/James Arthur - Impossible (Lyrics).mp3" },
    { name:"When I Stand", file: "song/Owen James When I Stand (Official Music Lyric Video).mp3" },
    { name: "Scott - FE!N ft", file: "song/Travis Scott - FE!N ft. Playboi Carti.mp3" },
    { name: "NF - The Search", file: "song/NF - The Search.mp3" },
    { name: "Counting Stars", file: "song/OneRepublic - Counting Stars.mp3" },
    { name: "Daniel - Falling", file: "song/Trevor Daniel - Falling (Lyrics).mp3" },
    { name: "Kalmi - Hanumankind", file: "song/Hanumankind, Kalmi - Hanumankind – Big Dawgs  Prod. Kalmi (Official Music Video)  Def Jam India.mp3" },
    { name: "GW - My Gang", file: "song/GW - My Gang [GANGSTER TRAP].mp3" },
    { name: "Baby-Yung", file: "song/bady yung.mp3" },
    { name: "Dax - Dear Alcohol", file: "song/Dax - Dear Alcohol (Official Music Video).mp3" },
    { name: "In Da Club", file: "song/50 Cent - In Da Club (Official Music Video).mp3" },
];

let currentSong = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("songTitle");
const progress = document.getElementById("progress");
const songSelect = document.getElementById("songSelect");
const timeDisplay = document.getElementById("timeDisplay");

// Audio visualizer setup
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const source = audioContext.createMediaElementSource(audio);
const analyser = audioContext.createAnalyser();
source.connect(analyser);
analyser.connect(audioContext.destination);
analyser.fftSize = 256;

const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

// Fill dropdown
songs.forEach((song, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = song.name;
    songSelect.appendChild(option);
});

function loadSong(index) {
    audio.src = songs[index].file;
    title.innerText = songs[index].name;
    songSelect.value = index;
}

function playPause() {
    if (audio.paused) {
        audioContext.resume();
        audio.play();
    } else {
        audio.pause();
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
}

songSelect.addEventListener("change", () => {
    currentSong = parseInt(songSelect.value);
    loadSong(currentSong);
    audio.play();
});

audio.addEventListener("ended", nextSong);

// Progress + Time
audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration)) {
        progress.value = (audio.currentTime / audio.duration) * 100;

        let currentMin = Math.floor(audio.currentTime / 60);
        let currentSec = Math.floor(audio.currentTime % 60);
        let durationMin = Math.floor(audio.duration / 60);
        let durationSec = Math.floor(audio.duration % 60);

        if (currentSec < 10) currentSec = "0" + currentSec;
        if (durationSec < 10) durationSec = "0" + durationSec;

        timeDisplay.textContent = `${currentMin}:${currentSec} / ${durationMin}:${durationSec}`;
    }
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Animation loop for background brightness effect
function animate() {
    requestAnimationFrame(animate);
    analyser.getByteFrequencyData(dataArray);

    let sum = dataArray.reduce((a, b) => a + b, 0);
    let average = sum / bufferLength;

    document.body.style.filter = `brightness(${1 + average / 500})`;
    document.body.style.transform = `scale(${1 + average / 1000})`;
}

animate();
loadSong(currentSong);