function convertTemp(){

    let temp = parseFloat(document.getElementById("tempInput").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    if(isNaN(temp)){
        document.getElementById("result").innerHTML = "❌ Enter a valid number";
        return;
    }

    let result;

    // Celsius conversions
    if(from === "celsius"){
        if(to === "fahrenheit")
            result = (temp * 9/5) + 32;
        else if(to === "kelvin")
            result = temp + 273.15;
        else
            result = temp;
    }

    // Fahrenheit conversions
    if(from === "fahrenheit"){
        if(to === "celsius")
            result = (temp - 32) * 5/9;
        else if(to === "kelvin")
            result = (temp - 32) * 5/9 + 273.15;
        else
            result = temp;
    }

    // Kelvin conversions
    if(from === "kelvin"){
        if(to === "celsius")
            result = temp - 273.15;
        else if(to === "fahrenheit")
            result = (temp - 273.15) * 9/5 + 32;
        else
            result = temp;
    }

    document.getElementById("result").innerHTML =
        `${temp} ${from} = ${result.toFixed(2)} ${to}`;
}
