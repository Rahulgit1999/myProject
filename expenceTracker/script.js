document.addEventListener("DOMContentLoaded", () => {
    const expence_Form = document.getElementById("expence_form");
    const expence_Name = document.getElementById("expence_name");
    const expence_amt = document.getElementById("expence_amount");
    const expence_list = document.getElementById("expence_List");
    const totalamt = document.getElementById("total_amt");

    let Expence = JSON.parse(localStorage.getItem("expenses")) || [];

    // Initial render
    render();
    updateTotal();

    expence_Form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = expence_Name.value.trim();
        const amount = parseFloat(expence_amt.value.trim());

        if (name !== "" && !isNaN(amount) && amount > 0) {
            const newExpence = {
                id: Date.now(),
                name: name,
                amount: amount
            };
            Expence.push(newExpence);
            saveExpanceToLocal();
            render();
            updateTotal();
            expence_Name.value = "";
            expence_amt.value = "";
        }
    });

    function calculateTotal() {
        return Expence.reduce((sum, expence) => sum + expence.amount, 0);
    }

    function saveExpanceToLocal() {
        localStorage.setItem("expenses", JSON.stringify(Expence));
    }

    function render() {
        expence_list.innerHTML = "";
        Expence.forEach(expence => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${expence.name} - $${expence.amount} 
                <button data-id="${expence.id}">Delete</button>
            `;
            expence_list.appendChild(li);
        });
    }

    function updateTotal() {
        totalamt.textContent = "$" + calculateTotal();
    }

    expence_list.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const expenceId = parseInt(e.target.getAttribute("data-id"));
            Expence = Expence.filter(expence => expence.id !== expenceId);
            saveExpanceToLocal();
            render();
            updateTotal();
        }
    });
});
