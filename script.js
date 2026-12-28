const form = document.querySelector("form");

form.addEventListener('submit', function(e){
    e.preventDefault();
    const income = document.querySelector("#Income");
    const amount = Number(income.value);

    // let h2 = document.createElement(h2);
    // div.appendChild(h2)

    const result = document.querySelector('h2')
    let totaltax = 0;
    
    if (amount <= 1200000) {
        totaltax = 0;

    } else if(amount <= 1600000){
        totaltax = (amount-1200000) * 0.15;

    } else if(amount <= 2000000){
        totaltax = (amount-1600000) * 0.20 + 60000;

    } else if(amount <= 2400000){
        totaltax = (amount-2000000) * 0.25 + 60000 + 80000;

    } else {
        totaltax = (amount-2400000) * 0.30 + 60000 + 80000 + 100000 ;
    }

    result.textContent = `Total Tax: ${totaltax.toLocaleString("en-IN")}`
    form.reset()
})