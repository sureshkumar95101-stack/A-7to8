// Start the timer immediately
const myInterval = setInterval(myTimer, 1000);

function myTimer() {
  const date = new Date();
  document.getElementById("date-display").innerHTML = date.toDateString();
  document.getElementById("clock-display").innerHTML = date.toLocaleTimeString();
}




window.onbeforeunload = function(e) {
  // The message displayed is controlled by the browser, but returning a non-empty string
  // or calling preventDefault() will trigger the confirmation dialog in most browsers.
  e.preventDefault(); 
  e.returnValue = ''; // Standard way for older browsers

  // Return a string for older browsers (newer ones use a generic browser-controlled message)
  return 'You have unsaved changes. Are you sure you want to leave?';
};

 
