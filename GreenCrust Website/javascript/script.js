function updateDateTime() {

    const now = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-ZA", dateOptions);

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString("en-ZA");
}

updateDateTime();

setInterval(updateDateTime, 1000);

const specials = [
    "Fresh Sourdough Bread - 10% Off",
    "Chocolate Croissants - Buy 2 Get 1 Free",
    "Whole Wheat Bread Special",
    "Cinnamon Rolls Discount",
    "Vegan Pastries Special",
    "Artisan Baguettes Promotion"
];

const day = new Date().getDay();

document.getElementById("daily-special").innerHTML =
    specials[day];

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("orderForm");

    if(form){

        form.addEventListener("submit", function(event){

            event.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let order = document.getElementById("order").value.trim();

            if(name === "" || email === "" || phone === "" || order === ""){

                alert("Please fill in all fields.");

                return;
            }

            if(!email.includes("@")){

                alert("Please enter a valid email address.");

                return;
            }

            document.getElementById("message").innerHTML =
            "Thank you! Your order has been submitted successfully.";

            form.reset();

        });

    }

});