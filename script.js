const statusText = document.getElementById("statusText");
const toggleBtn = document.getElementById("toggleBtn");

let isOn = false;

toggleBtn.addEventListener("click", function () {
    isOn = !isOn;

    if (isOn) {
        statusText.textContent = "ON";
        statusText.classList.add("on");
        toggleBtn.classList.add("on");
    } else {
        statusText.textContent = "OFF";
        statusText.classList.remove("on");
        toggleBtn.classList.remove("on");
    }
});
