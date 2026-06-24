function updateFooterDateTime() {
 
  const now = new Date();

  const options = {
    weekday: 'short', // "Thu"
    year: 'numeric',  // "2026"
    month: 'short', // "Jun"
    day: 'numeric',   // "25"
    hour: '2-digit',  // "03"
    minute: '2-digit',// "04"
    second: '2-digit',// "02"
    hour12: true      // Use AM/PM format
  };

 
  const formattedDateTime = now.toLocaleString(undefined, options);


  document.getElementById('footer-date-time').textContent = formattedDateTime;
}


updateFooterDateTime();

setInterval(updateFooterDateTime, 1000);
