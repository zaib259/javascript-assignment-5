clearOutput = () => {
    document.getElementById("clearOutput").onclick = function () {
        document.getElementById("output").innerHTML = ""
    }
}
clearInput = () => {
    document.getElementById("clearInput").onclick = function () {
        document.getElementById("input").value = ""
    }
}

output = (html) => {
    document.getElementById("output").innerHTML = html
}

clearInput()
clearOutput()

function toastify(msg) {
    Toastify({
        text: msg,
        duration: 3000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "left", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, #000000, #c93d3d)",
        },
        onClick: function () { } // Callback after click
    }).showToast();
}

//Round A Number
function round() {
    let num = document.getElementById("input").value;
    if (!num) {
        toastify("Enter your number")
        return
    }

    let rounded = Math.round(num)
    let html = "<h1 style= 'color: green;'>" + rounded + "</h1>" + "<p>is Your Rounded Number."
    output(html)
}


//Ceil A Number
function ceil() {
    let num = document.getElementById("input").value;
    if (!num) {
        toastify("Enter your number")
        return
    }
    let ceil = Math.ceil(num);
    let html = "<h1 style= 'color: green;'>" + ceil + "</h1>" + "<p>is Your Ceiled Number."
    output(html)
}

//Floor A Number
function floor() {
    let num = document.getElementById("input").value;
    if (!num) {
        toastify("Enter a number")
        return
    }

    let floor = Math.floor(num);
    let html = "<h1 style= 'color: green;'>" + floor + "</h1>" + "<p>is Your Floored Number."
    output(html)
}

//Generate A Random Number
function random() {
    let num = Math.random();
    let html = "<h1 style= 'color: green;'>" + num + "</h1>" + "<p>is Your Random Number."
    output(html)
}

//Throw A Dice
function dice() {
    let num = Math.random();
    let dice = num * 6 + 1;
    let result = Math.floor(dice)
    let html = "<h1 style= 'color: green;'>" + result + "</h1>" + "<p>is Your Random Dice Number."
    output(html)
}

//Generate A Strong Password
function password() {
    length = document.getElementById("input").value;

    if (!length) {
        toastify("Enter Password Length")
        return;
    }

    randomStrings = ""
    let ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let abc = "abcdefghijklmnopqrstuvwxyz"
    let num = "0123456789"
    let symbol = "!@#$%^&*()_+}{:?></"
    let possibleString = ABC + abc + num + symbol;

    for (i = 0; i < length; i++) {
        randomString = Math.random();
        randomStrings += possibleString.charAt(Math.floor(randomString * possibleString.length))
    }
    let html = "<h1 style= 'color: green;'>" + randomStrings + "</h1>" + "<p>is Your Generated Password."
    output(html)
}

//Calculate GST
function gst() {
    let nums = document.getElementById("input").value;

    if (!nums) {
        toastify("Enter your number")
        return
    }
    let num = Math.floor(nums)
    let gst = Math.floor((num * 17) / 100);
    let totalPrice = num;
    let afterGst = Math.floor(totalPrice - gst)

    html = "<h1 style= 'color: green;'>Your Calculated GST.</h1>" + "Your Amount = " + num + "<br>" + "Total GST '17%' = " + gst + "<br>" + "Remaining Amount = " + afterGst + "/-";
    output(html)
}

//Converting Strings
function converting(){
    let str = document.getElementById("input").value;

    if(!str){
        toastify("Enter Your string.")
        return;
    }
    let num = Number(str);

    html = "<h1 style= 'color: green;'>" + num + "</h1>" + "Is Converted to Number.";
    output(html)
}

//Controlling Length
function controlling(){
    let str = document.getElementById("input").value;
    if(!str){
        toastify("Enter Your strings.")
        return;
    }
    let num = Number(str);
    let fix = num.toFixed(2)

    html = "<h1 style= 'color: green;'>" + fix + "</h1>" + "Length Fixed to 0.2.";
    output(html)
}

