function getSeason() {
  let monthInput = document.getElementById("monthInp").value;
  let month = monthInput.trim().toLowerCase();
  let seasonOutput = document.getElementById("seasonOutput");

  if (month === "december" || month === "january" || month === "february") {
    seasonOutput.innerHTML = "The season is Winter";
    document.body.style.backgroundImage = "url('./winter.jpg')";
  } else if (month === "march" || month === "april" || month === "may") {
    seasonOutput.innerHTML = "The season is Spring";
    document.body.style.backgroundImage = "url('./spring.jpg')";
  } else if (month === "june" || month === "july" || month === "august") {
    seasonOutput.innerHTML = "The season is Summer";
    document.body.style.backgroundImage = "url('./summer.jpg')";
  } else if (
    month === "september" ||
    month === "october" ||
    month === "november"
  ) {
    seasonOutput.innerHTML = "The season is Autumn";
    document.body.style.backgroundImage = "url('./autmn.jpg')";
  } else {
    seasonOutput.innerHTML = "Please enter a month!";
  }
}
