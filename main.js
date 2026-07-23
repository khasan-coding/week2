// JSON-style JavaScript object containing singer information
const singers = [
  {
    name: "Miley Cyrus",
    dateOfBirth: "November 23, 1992",
    bestSongs: ["Flowers", "Wrecking Ball"],
    hometown: "Franklin, Tennessee"
  },
  {
    name: "Ed Sheeran",
    dateOfBirth: "February 17, 1991",
    bestSongs: ["Perfect", "Shape of You"],
    hometown: "Framlingham, England"
  },
  {
    name: "Olivia Rodrigo",
    dateOfBirth: "February 20, 2003",
    bestSongs: ["good 4 u", "drivers license"],
    hometown: "Temecula, California"
  },
  {
    name: "Drake",
    dateOfBirth: "October 24, 1986",
    bestSongs: ["God's Plan", "One Dance"],
    hometown: "Toronto, Canada"
  }
];

// Run after the page has loaded
document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("singerTableBody");

  singers.forEach((singer) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="fw-semibold">${singer.name}</td>
      <td>${singer.dateOfBirth}</td>
      <td>${singer.bestSongs.join(", ")}</td>
      <td>${singer.hometown}</td>
    `;

    tableBody.appendChild(row);
  });
});
