document.addEventListener("DOMContentLoaded", async () => {
  
  const fetchData = async () => {
    const API_URL = "https://api.github.com/users";

    // exception handling
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      return data;
    } catch (error) {
      document.getElementById("error").innerText = "error";
    }
  };

  const renderData = ([...data]) => {    
    const displayTable = document.getElementById("displayTable");
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tr1 = document.createElement("tr");
    const tbody = document.createElement("tbody");
    table.classList = ["table table-info table-striped"];

    displayTable.innerHTML = ""
    console.log(data);
    if(data.length === 0) {
      displayTable.innerHTML = "<p>No results found</p>";
      return;
    }

    const headings = [
      "Profile Pic",
      "username",
      "Follower Count",
      "Show Repos",
      "URL",
    ];

    headings.forEach((item) => {
      const th = document.createElement("th");
      th.innerText = item;
      th.scope = "col";
      tr1.appendChild(th);
    });

    data.map((item) => {
      const tr = document.createElement("tr");
      headings.forEach((head) => {
        const td = document.createElement("td");

        if (head === "Profile Pic") {
          const img = document.createElement("img");
          img.src = item.avatar_url;
          img.alt = item.login;
          img.classList = ["rounded-circle"];
          img.height = 75;
          img.width = 75;
          td.appendChild(img);
        } else if (head === "username") {
          td.innerText = item.login;
        } else if (head === "Follower Count") {
          td.innerText = item.followers_url.length;
        } else if (head === "Show Repos") {
          const anchor = document.createElement("a");
          anchor.innerText = "Go To Repo";
          anchor.href = `https://github.com/${item.login}?tab=repositories`;
          anchor.target = "_blank";
          td.appendChild(anchor);
        } else if (head === "URL") {
          const anchor = document.createElement("a");
          anchor.innerText = "User Data";
          anchor.href = item.url;
          anchor.target = "_blank";
          td.appendChild(anchor);
        }

        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    thead.appendChild(tr1);
    table.appendChild(thead);
    table.appendChild(tbody);
    displayTable.appendChild(table);
  };


  const data = await fetchData();

  renderData(data);

  const applyFilter = () => {
    
    const searchKey = new RegExp(document.getElementById("searchKey").value);
    const sortKey = document.getElementById("sortKey").value;

    if(searchKey|| sortKey){
      const searchItems = data.filter((item) => item.login.match(searchKey));
      const sortItems = searchItems.sort((item1, item2) =>
        sortKey === "asc"
          ? item1.followers_url.length - item2.followers_url.length
          : item2.followers_url.length - item1.followers_url.length
      );
    
    renderData(sortItems);
    }

  };

  document.getElementById("applyFilter").addEventListener("click", applyFilter);
});