
let reduceTextWithEndingSuffix=(text, maxCharacters) =>{
    if (text.length <= maxCharacters) {
      return text;
    } else {
      const reducedText = text.slice(0, maxCharacters);

      const last3Chars = text.slice(-3);

      const reducedTextWithEllipsis = reducedText + '... ' + last3Chars;

      return reducedTextWithEllipsis;
    }
}

const stripslashes = (str) => {
  return str.replace(/\\/g, '');
}


function convertNewsDateFormat(isoDate) {
  const date = new Date(Date.parse(isoDate)); // Ensures consistent parsing across browsers
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).replace(',', '');
}



function formatDateMode(timestampString) {
    const timestamp = new Date(timestampString);
  
    // Check if the provided value is a valid date
    if (isNaN(timestamp.getTime())) {
      return 'Invalid Date';
    }
  
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
  
    return timestamp.toLocaleDateString('en-US', options);
  }
  

  function timeAgo(fromDateString, toDateString = new Date().toISOString()) {
    const fromDate = new Date(fromDateString);
    const toDate = new Date(toDateString);
  
    const seconds = Math.floor((toDate - fromDate) / 1000);
  
    if (seconds < 60) {
      return `${seconds} second${seconds !== 1 ? 's' : ''} ago`;
    }
  
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    }
  
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    }
  
    const days = Math.floor(hours / 24);
    if (days < 7) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    }
  
    const weeks = Math.floor(days / 7);
    if (weeks < 4.33) {
      return `${weeks} week${weeks !== 1 ? 's' : ''} ago`;
    }
  
    const months = Math.floor(days / 30.44);
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''} ago`;
    }
  
    const years = Math.floor(months / 12);
    return `${years} year${years !== 1 ? 's' : ''} ago`;
  }
  
  // Example usage
  const fromDate = '2023-11-22 02:03:04.786';
  const timeDifference = timeAgo(fromDate);
  console.log(timeDifference);
  
  function formatBlogContent(content) {
    // Replace \r\n with <br/> and use CSS white-space property
    let formattedContent = content.replace(/\r\n/g, "<br/>");
    formattedContent = formattedContent.replace("<p></p>", "<br/>");
    //return `<div style="white-space: pre-line;">${formattedContent}</div>`;

    return formattedContent 
  }
  



function generateChartData(metricData) {
  const today = new Date();
  const chartData = {};

  Object.keys(metricData).forEach(interval => {
      const intervalData = metricData[interval];
      const intervalChartData = [];

      // Calculate the start date based on the interval
      const startDate = new Date(today);
      switch (interval) {
          case '1W':
              startDate.setDate(today.getDate() - 6);
              break;
          case '2W':
              startDate.setDate(today.getDate() - 13);
              break;
          case '1M':
              startDate.setMonth(today.getMonth() - 1);
              break;
          case '3M':
              startDate.setMonth(today.getMonth() - 3);
              break;
          case '6M':
              startDate.setMonth(today.getMonth() - 6);
              break;
          case '1Y':
              startDate.setFullYear(today.getFullYear() - 1);
              break;
          case '5Y':
              startDate.setFullYear(today.getFullYear() - 5);
              break;
          default:
              break;
      }

      // Generate data points
      let numberOfPoints = 1;
      let dateIncrement = 1;
      let dateFormat = '';
      if (interval === '1W' || interval === '2W') {
          numberOfPoints = interval === '1W' ? 7 : 14; // For 1 week (1W) and 2 weeks (2W), generate data points for each day
          dateIncrement = 1;
          dateFormat = 'MMMM D';
      } else if (interval === '1M' || interval === '3M' || interval === '6M') {
          numberOfPoints = interval === '1M' ? 30 : (interval === '3M' ? 3 : 6); // For 1 month, 3 months, and 6 months, generate data points for each month
          dateIncrement = 1;
          dateFormat = 'MMMM';
      } else if (interval === '1Y') {
          numberOfPoints = 12; // For 1 year, generate data points for each month
          dateIncrement = 1;
          dateFormat = 'MMMM';
      } else if (interval === '5Y') {
          numberOfPoints = 5; // For 5 years, generate data points for each year
          dateIncrement = 1;
          dateFormat = 'YYYY';
      }

      for (let i = 0; i < numberOfPoints; i++) {
          const currentDate = new Date(startDate);
          if (interval === '1W' || interval === '2W' || interval === '1M' || interval === '3M' || interval === '6M' || interval === '1Y' || interval === '5Y') {
              currentDate.setDate(startDate.getDate() + (i * dateIncrement));
          }

          // Find data for the current date
          let label = '';
          if (interval === '1W' || interval === '2W') {
              label = `week${numberOfPoints - i}`;
          } else if (interval === '1M' || interval === '3M' || interval === '6M') {
              label = `month${numberOfPoints - i}`;
          } else if (interval === '1Y') {
              label = `month${currentDate.toLocaleString('default', { month: 'long' })}`;
          } else if (interval === '5Y') {
              label = `year${currentDate.getFullYear()}`;
          }

          // Add the data point to chartData
          const dataPoint = {
              label: label,
              total: 0 // Initialize total to 0
          };

          // Fill in additional points with the same value as total
          for (let j = 1; j <= numberOfPoints; j++) {
              dataPoint[`point${j}`] = 0;
          }

          intervalChartData.push(dataPoint);
      }

      // Fill in the actual data from metricData
      intervalData.forEach(item => {
          const date = new Date(item.date);
          const dateIndex = intervalChartData.findIndex(data => {
              if (interval === '1M') {
                  return data.label === `month${date.getMonth() + 1}`;
              } else if (interval === '1W' || interval === '2W') {
                  return data.label === `week${Math.floor((date - startDate) / (7 * 24 * 3600 * 1000)) + 1}`;
              } else if (interval === '3M' || interval === '6M' || interval === '1Y' || interval === '5Y') {
                  return data.label === `month${date.getMonth() + 1}` || data.label === `year${date.getFullYear()}`;
              }
          });
          if (dateIndex !== -1) {
              intervalChartData[dateIndex].total += item.total; // Increment total
              for (let j = 1; j <= numberOfPoints; j++) {
                  intervalChartData[dateIndex][`point${j}`] = intervalChartData[dateIndex].total;
              }
          }
      });

      chartData[interval] = intervalChartData;
  });

  return chartData;
}

function divideDataIntoSevenPoints(data) {
    // Initialize an object to hold the points
    let points = {
        "Point1": 0,
        "Point2": 0,
        "Point3": 0,
        "Point4": 0,
        "Point5": 0,
        "Point6": 0,
        "Point7": 0
    };

    // Get today's date
    const today = new Date();
    
    // Find the latest date in the data
    const latestDate = new Date(Math.max(...data.map(entry => new Date(entry.date))));

    // Calculate the number of points based on the days between today and the latest date in the data
    const daysDifference = Math.ceil((today - latestDate) / (1000 * 60 * 60 * 24));
    const numPoints = Math.min(7, daysDifference + 1); // Ensure a maximum of 7 points

    // Loop through the data
    data.forEach(entry => {
        // Get the date and total from the entry
        const { date, total } = entry;

        // Calculate the index of the point based on the date
        const index = getPointIndex(date, today, numPoints);

        // Add the total to the corresponding point
        points[`Point${index}`] += total;
    });

    // Convert the points object into an array of objects with "label" instead of "date"
    const result = [];
    for (let i = 0; i < numPoints; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(today.getDate() - i);
        const label = currentDate.toISOString().split('T')[0];
        result.push({
            label: label,
            total: points[`Point${i + 1}`]
        });
    }

    return result;
}

// Function to calculate the index of the point based on the date
function getPointIndex(date, today, numPoints) {
    const currentDate = new Date(date);
    const diffTime = Math.abs(today - currentDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const index = Math.min(numPoints, diffDays + 1);
    return index; // Return the index of the point
}

function getDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  }
  
  function getTime(dateString) {
    const date = new Date(dateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12; // Convert 0 to 12 for 12 AM
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  }
  

export default {
    reduceTextWithEndingSuffix,
    formatDateMode,
    timeAgo,
    formatBlogContent,
    stripslashes,
    generateChartData,
    divideDataIntoSevenPoints,
    getDate,
    getTime,
    convertNewsDateFormat,

};