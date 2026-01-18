function calculateFlames() {
    let name1 = document.getElementById("name1").value;
    let name2 = document.getElementById("name2").value;
    let result = document.getElementById("result");

    if (name1.trim() === "" || name2.trim() === "") {
        result.innerText = "❗ Please enter both names";
        return;
    }

    name1 = name1.toLowerCase().replace(/\s/g, "");
    name2 = name2.toLowerCase().replace(/\s/g, "");

    let a = Array(26).fill(0);
    let b = Array(26).fill(0);

    for (let c of name1) a[c.charCodeAt(0) - 97]++;
    for (let c of name2) b[c.charCodeAt(0) - 97]++;

    let remaining = 0;
    for (let i = 0; i < 26; i++) {
        let common = Math.min(a[i], b[i]);
        remaining += (a[i] - common) + (b[i] - common);
    }

    let flames = ['F','L','A','M','E','S'];
    let index = 0;

    while (flames.length > 1) {
        index = (index + remaining - 1) % flames.length;
        flames.splice(index, 1);
    }

    const map = {
        F: "Friends 🤝",
        L: "Love ❤️",
        A: "Affection 😊",
        M: "Marriage 💍",
        E: "Enemies 😡",
        S: "Siblings 👫"
    };

    result.innerText = "Result: " + map[flames[0]];
}
