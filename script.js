function getSeason() {
  let monthInput = document.getElementById("monthInp").value;
  let month = monthInput.trim().toLowerCase();
  let seasonOutput = document.getElementById("seasonOutput");

  if (month === "december") {
    seasonOutput.innerHTML = "The season is Winter";
    document.body.style.backgroundImage = "url('./winter.jpg')";
  } else if (month === "january") {
    seasonOutput.innerHTML = "The season is Winter";
    document.body.style.backgroundImage = "url('./winter.jpg')";
  } else if (month === "february") {
    seasonOutput.innerHTML = "The season is Winter";
    document.body.style.backgroundImage = "url('./winter.jpg')";
  } else if (month === "march") {
    seasonOutput.innerHTML = "The season is Spring";
    document.body.style.backgroundImage = "url('./spring.jpg')";
  } else if (month === "april") {
    seasonOutput.innerHTML = "The season is Spring";
    document.body.style.backgroundImage = "url('./spring.jpg')";
  } else if (month === "may") {
    seasonOutput.innerHTML = "The season is Spring ";
    document.body.style.backgroundImage = "url('./spring.jpg')";
  } else if (month === "june") {
    seasonOutput.innerHTML = "The season is Summer";
    document.body.style.backgroundImage = "url('./summer.jpg')";
  } else if (month === "july") {
    seasonOutput.innerHTML = "The season is Summer";
    document.body.style.backgroundImage = "url('./summer.jpg')";
  } else if (month === "august") {
    seasonOutput.innerHTML = "The season is Summer";
    document.body.style.backgroundImage = "url('./summer.jpg')";
  } else if (month === "september") {
    seasonOutput.innerHTML = "The season is Autumn";
    document.body.style.backgroundImage = "url('./autumn.jpg')";
  } else if (month === "october") {
    seasonOutput.innerHTML = "The season is Autumn";
    document.body.style.backgroundImage = "url('./autmn.jpg')";
  } else if (month === "november") {
    seasonOutput.innerHTML = "The season is Autumn";
    document.body.style.backgroundImage = "url('./autmn.jpg')";
  } else {
    seasonOutput.innerHTML = "Please enter a month!";
  }
}
