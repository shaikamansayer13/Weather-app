const userinput = document.getElementById("userinput");
const getresult = document.getElementById("but");
const result = document.getElementById("result");

// click event
getresult.addEventListener("click", callapi);

// enter key support 🔥
userinput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    callapi();
  }
});

async function callapi() {
  const city = userinput.value.trim();

  if (city === "") {
    alert("Enter city");
    return;
  }

  // loading state
  result.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await response.json();

    const temp = data.current_condition[0].temp_C;
    const desc = data.current_condition[0].weatherDesc[0].value;
    const cityName = data.nearest_area[0].areaName[0].value;
    const country = data.nearest_area[0].country[0].value;

    // update UI
    result.innerHTML = `
      <h2>${cityName}, ${country}</h2>
      <p>🌡️ Temperature: ${temp}°C</p>
      <p>☁️ ${desc}</p>
    `;
  }
  
  catch (error) {
    result.innerHTML = "❌ City not found";
  }
}