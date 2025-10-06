let btn = document.querySelector("#searchBtn");

btn.addEventListener("click", async () => {
    const country = document.querySelector("#countryInput").value.trim();
    if (country === "") return alert("Please enter a country or university name");

    try {
        let colleges = await getCollege(country);
        show(colleges);
    } catch (err) {
        console.error(err);
        alert("Something went wrong while fetching data");
    }
});

function show(colleges) {
    document.querySelector("#len").innerText = colleges.length;
    const list = document.querySelector("#list");
    list.innerHTML = "";

    colleges.forEach(col => {
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    });
}

async function getCollege(country) {
    const res = await fetch(`/api/getCollege?name=${encodeURIComponent(country)}`);
    if (!res.ok) throw new Error("API fetch failed");
    return res.json();
}
