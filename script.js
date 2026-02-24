let myInput = document.getElementById("myInput");
// console.log(myInput);

myInput.addEventListener('input', (event) => {  //use chnage instaed of input
    console.log(event);

    console.log("Input value:", event.target.value);
    console.log("Input name:", event.target.name);
    console.log("Input type:", event.inputType);
    console.log("Event type", event.type);

    document.querySelector(".inputValue").textContent = `Input value: ${event.target.value}`;

    document.querySelector(".inputName").textContent = `Input name: ${event.target.name}`;

    document.querySelector(".inputType").textContent = `Input type: ${event.inputType}`;

    document.querySelector(".eventType").textContent = `Event Type: ${event.type}`;
});