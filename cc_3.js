let customers = [
    {
        name: "Leopold",
        email: "leothelion@gmail.com",
        purchases: ["Castle", "Crown", "Sword"]
    },
    {
        name: "Evilwizardington",
        email: "darksorcerer@yahoo.com",
        purchases: ["Tower", "Scepter", "Orb"]
    },
    {
        name: "Thor",
        email: "godofthunder@gmail.com",
        purchases: ["Nails", "Hammer", "Wood"]
    }
];
//Created an array with multiple segments with array of strings inside.//

customers.push({
        name: "John",
        email: "jwilliams@gmail.com",
        purchases: ["Grill", "Bench", "Rug"]
    })
//Pushed John into array//

customers.shift()
//Shifted out Leopold from array//

customers[0].email = "superdarksorcerer@yahoo.com"
//Updated Evilwizardington's email//

customers[1].purchases.push("Axe")
//Pushed Thor's new purchase//

customers.forEach(obj => console.log(`name: ${obj.name}`,
`email: ${obj.email}`,
`purchases: ${obj.purchases}`
));
//Logged everything in console with template literals.//
