const fileInput = document.getElementById("fileInput");
const video = document.getElementById("videoPlayer");
const audio = document.getElementById("audioPlayer");

fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    if (file.type.startsWith("video")) {
        audio.style.display = "none";
        video.style.display = "block";
        video.src = url;
        video.play();
    } 
    else if (file.type.startsWith("audio")) {
        video.style.display = "none";
        audio.style.display = "block";
        audio.src = url;
        audio.play();
    }
});const fileInput = document.getElementById("fileInput");
const video = document.getElementById("video");
const audio = document.getElementById("audio");

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    if (file.type.startsWith("video")) {
        audio.style.display = "none";
        video.style.display = "block";
        video.src = url;
        video.play();
    } else {
        video.style.display = "none";
        audio.style.display = "block";
        audio.src = url;
        audio.play();
    }
});const folderInput = document.getElementById("folderInput");
const videoList = document.getElementById("videoList");
const player = document.getElementById("videoPlayer");

folderInput.addEventListener("change", () => {
    videoList.innerHTML = "";

    const files = Array.from(folderInput.files)
        .filter(file => file.type.startsWith("video"));

    files.forEach(file => {
        const div = document.createElement("div");
        div.className = "item";
        div.textContent = file.webkitRelativePath;

        div.onclick = () => {
            player.src = URL.createObjectURL(file);
            player.play();
        };

        videoList.appendChild(div);
    });
});const folderInput = document.getElementById("folderInput");
const videoList = document.getElementById("videoList");
const player = document.getElementById("videoPlayer");

let videos = [];
let currentIndex = 0;

folderInput.addEventListener("change", () => {
    videos = Array.from(folderInput.files)
        .filter(file => file.type.startsWith("video"));

    videoList.innerHTML = "";

    videos.forEach((file, index) => {
        const div = document.createElement("div");
        div.className = "item";
        div.textContent = file.webkitRelativePath;

        div.onclick = () => playVideo(index);

        videoList.appendChild(div);
    });

    if (videos.length > 0) playVideo(0);
});

function playVideo(index) {
    currentIndex = index;
    player.src = URL.createObjectURL(videos[index]);
    player.play();
}

function nextVideo() {
    if (currentIndex < videos.length - 1) {
        playVideo(currentIndex + 1);
    }
}

function prevVideo() {
    if (currentIndex > 0) {
        playVideo(currentIndex - 1);
    }
}

// Auto play next when video ends
player.addEventListener("ended", () => {
    if (currentIndex < videos.length - 1) {
        playVideo(currentIndex + 1);
    }
});