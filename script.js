// Single number button and input
let singleNo = document.getElementById("singleNo");
let singleBtn = document.getElementById("singleBtn");
let singleResult = document.getElementById("singleResult");

// find according to range
let range1 = document.getElementById("range1");
let range2 = document.getElementById("range2");
let groupBtn = document.getElementById("evenBtn");
let oddBtn = document.getElementById("oddBtn");
let rangeResult = document.getElementById("rangeResult");



// logic to find single number
singleBtn.addEventListener("click", function () {
    let value = parseInt(singleNo.value);

    if (isNaN(value)) {
        alert("Please enter valid value");
        return;
    }

    if (value % 2 === 0) {
        singleResult.style.display = "block";
        singleResult.textContent = `${value},  This is an even number`;
        console.log(value, "this is Even number");
    } else {
        singleResult.style.display = "block";
        singleResult.textContent = `${value}, This is an odd number`;
        console.log(value, "this is odd number");
    }
});

// logic for multiple even number
groupBtn.addEventListener("click", () => {

    let input1 = parseInt(range1.value);
    let input2 = parseInt(range2.value);

    let showEven = []

    if (isNaN(input1) || isNaN(input2)) {
        alert("Please enter both value");
        return;
    }

    let start = Math.min(input1, input2);
    let end = Math.max(input1, input2);

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            showEven.push(`${i}`)
            // rangeResult.textContent = `${i}, `;
            console.log(i)
        }
    }
    rangeResult.style.display = "block";
    rangeResult.scrollTop = 0;
    rangeResult.textContent = showEven.join(", ");

})


// logic for multiple odd number
oddBtn.addEventListener("click", () => {
    let input1 = parseInt(range1.value);
    let input2 = parseInt(range2.value);

    let showOdd = []

    if (isNaN(input1) || isNaN(input2)) {
        alert("Please enter both value");
        return;
    }
    let start = Math.min(input1, input2);
    let end = Math.max(input1, input2);

    for (let i = start; i <= end; i++) {
        if (i % 2 != 0) {
            showOdd.push(`${i}`);
            // rangeResult.textContent = `${i}, `;
            console.log(i)
        }
    }
    rangeResult.style.display = "block";
    rangeResult.scrollTop = 0;
    rangeResult.textContent = showOdd.join(", ");

});


