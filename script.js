function appendToDisplay(input) {
    document.getElementById("display").value += input;
}
function calculate() {
    const num = document.getElementById("display").value
    try {
        document.getElementById("display").value = eval(num);
    } catch (err) {
        document.getElementById("display").value = "Error";

    }
}
function clearDisplay(){
    document.getElementById("display").value = "";
}