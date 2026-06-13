const pianoKeys = document.querySelectorAll(".piano-keys .key");
const volumeSlider = document.querySelector(".volume-slider input");
const keyCheckbox = document.querySelector(".key-checkbox input");

let allKeys =  [];
let audio = new Audio("tunes/a.wav");

const playTune = (key) => {
    audio.src = `tunes/${key}.wav`; //passing audio when key is pressed
    audio.play();//playing audio

    const clickedKey = document.querySelector(`[data-key"${key}"]`);
    clickedKey.classList.add("active");
    setTimeout(() => {
        clickedKey.classList.remove("active");
    },150);

}

const handleVolume = (e) => {
    audio.volume = e.target.value;
}


pianoKeys.forEach(key => {
    allKeys.push(key.dataset.key);
    //calling the playTune function with passing data-key value as an argument 
    key.addEventListener("click", () => playTune(key.dataset.key));
});

const showHideKeys = () => {
    pianoKeys.forEach(key => key.classList.toggle("hide"));
}

const pressedKey = (e) => {
    if(allKeys.include(e.key)) 
    playTune(e.key);
}



keyCheckbox.addEventListener("click",showHideKeys);
volumeSlider.addEventListener("input",handleVolume);
document.addEventListener("keydown", pressedKey);