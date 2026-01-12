const myButton = document.getElementById('switch');

function toggleButtonState() {
    const screenWidth = window.innerWidth;
    const breakpoint = 610; 

    if (screenWidth > breakpoint) {
        myButton.disabled = true;
    } else {
        myButton.disabled = false;
    }
}

toggleButtonState();

window.addEventListener('resize', toggleButtonState);