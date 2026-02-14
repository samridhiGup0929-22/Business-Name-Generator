//Create a business name generator by combining list of adjectives and shop name and another word without using arrays

/*Adjectives:
Crazy
Amazing
Incredible
Fantastic
Superb

Shop Names:
Store
Food
Mart
Outlet
Bazaar

Other Words:
Hub
Center
Point
World
Land

Example Output:
Crazy Store Hub
Amazing Shop Center
Incredible Mart Point
Fantastic Outlet World
Superb Bazaar Land*/

function generateName() {

    let adjective, shop, other;

    // Adjectives
    let a = Math.floor(Math.random() * 5) + 1;
    if (a === 1) adjective = "Crazy";
    else if (a === 2) adjective = "Amazing";
    else if (a === 3) adjective = "Incredible";
    else if (a === 4) adjective = "Fantastic";
    else adjective = "Superb";

    // Shop Names
    let s = Math.floor(Math.random() * 5) + 1;
    if (s === 1) shop = "Store";
    else if (s === 2) shop = "Food";
    else if (s === 3) shop = "Mart";
    else if (s === 4) shop = "Outlet";
    else shop = "Bazaar";

    // Other Words
    let o = Math.floor(Math.random() * 5) + 1;
    if (o === 1) other = "Hub";
    else if (o === 2) other = "Center";
    else if (o === 3) other = "Point";
    else if (o === 4) other = "World";
    else other = "Land";

    document.getElementById("result").innerText =
        adjective + " " + shop + " " + other;
}