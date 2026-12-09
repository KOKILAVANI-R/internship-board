let data = ["Python", "Java", "Web Development"];

function show() {
 let s = search.value.toLowerCase();
 let d = domain.value;

 internshipList.innerHTML = data
 .filter(x => x.toLowerCase().includes(s) &&
 (d == "all" || x == d))
 .map(x => `<h3>${x} Internship</h3>`)
 .join("") || "No internships found";
}

search.oninput = show;
domain.onchange = show;
show();