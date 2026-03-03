

let food = [
    { id: 1, name: "Phở", price: 20000, type: "món khai vị" },
    { id: 2, name: "Cơm rang", price: 30000, type: "món chính" },
    { id: 3, name: "Bánh ngọt", price: 15000, type: "món tráng miệng" },
    { id: 4, name: "Bánh su kem", price: 18000, type: "món khai vị" },
    { id: 5, name: "Thịt bò", price: 50000, type: "món chính" }
];

const showFood = () => {
    if (food.length === 0) {
        alert("Menu is empty!");
        return;
    }

    let result = food.map(item =>
        `ID: ${item.id} | Name: ${item.name} | Price: ${item.price} | Type: ${item.type}`
    ).join("\n");

    alert(result);
};

const checkTypes = ["món khai vị", "món chính", "món tráng miệng"];
const createFood = () => {
    let id;
    while (true) {
        id = Number(prompt("Enter id:"));
        if (!Number.isInteger(id) || id <= 0) {
            alert("ID must be a positive number!");
            continue;
        }
        if (food.some(item => item.id === id)) {
            alert("ID already exists!");
            continue;
        }
        break;
    }

    let name;
    while (true) {
        name =  prompt("Enter food name:");
         if (!name || name.trim() === "") {
            alert("Name cannot be empty!");
            continue;
        }
        if (food.some(value => value.name === name)){
            alert("Name already exists!");
            continue ;
        }
        break ;
    }

    let price;
    while (true) {
        price = Number(prompt("Enter price:"));
        if (!Number.isInteger(price) || price <= 0) {
            alert("Price must be a number greater than 0!");
            continue;
        }
        break;
    }

    let type;
    while (true) {
        type = prompt("Enter type (món khai vị / món chính / món tráng miệng):").toLowerCase().trim();
        if (!checkTypes.includes(type)) {  // dùng để so sánh khi người dùng nhập với mảng đã có sẵn   
            alert("Invalid type!");
            continue ;
        }
        break ;
    }
    let newFood = {
        id: id,
        name: name,
        price: price,
        type: type,
    }
    food.push(newFood);
    alert("Added successfully!");
};


const deleteFood = () => {
    let nameDelete = prompt("Enter name to delete:");

    let index = food.findIndex(item => item.name.toLowerCase() === nameDelete.toLowerCase());

    if (index === -1) {
        alert("Dish not found!");
        return;
    }
    let confirm = +prompt("Are you sure you want to delete? 1.yes or 2.no");
    if (confirm === 1) {
        food.splice(index, 1);
        alert("Deleted successfully!");
    } else {
        alert("Deleted failed!");
    }
};


const updateFood = () => {
    let id = Number(prompt("Enter id to update:"));

    let item = food.find(value => value.id === id);

    if (!item) {
        alert("Food not found!");
        return;
    }

    let newPrice = Number(prompt("Enter new price (leave blank to skip):"));
    if (newPrice !== "") {
        if (!Number.isInteger(newPrice) || newPrice <= 0) {
            alert("Invalid price!");
            return;
        }
        item.price = newPrice;
    }

    let newType = prompt("Enter new type (leave blank to skip):").toLowerCase().trim();
    if (newType !== "") {
        if (!validTypes.includes(newType)) {
            alert("Invalid type!");
            return;
        }
        item.type = newType;
    }

    alert("Updated successfully!");
};



const searchFood = () => {
    let nameSearch = prompt("Enter name to search:").toLowerCase();

    let results = food.filter(item =>item.name.toLowerCase().includes(nameSearch));

    if (results.length === 0) {
        alert("No dish found!");
        return;
    }

    let result = results.map(item =>
        `ID: ${item.id} | ${item.name} | ${item.price} | ${item.type}`
    ).join("\n");

    alert(result);
};


const filterType = () => {
    let type = prompt("Enter type to filter:").toLowerCase()    .trim();

    if (!validTypes.includes(type)) {
        alert("Invalid type!");
        return;
    }

    let results = food.filter(item => item.type === type);

    if (results.length === 0) {
        alert("No dish found for this type!");
        return;
    }

    let result = results.map(item =>`ID: ${item.id} | ${item.name} | ${item.price}`).join("\n");

    alert(result);
};


const totalPrice = () => {
    let result = food.reduce((acc,curr) => {
        return acc + curr.price ;
    },0);
    alert(result);
}


const sortPrice = () => {
    let choice = prompt("1.Gradually increase | 2. Gradually decreasing");

    if (choice === "1") {
        food.sort((a, b) => a.price - b.price);
    } else if (choice === "2") {
        food.sort((a, b) => b.price - a.price);
    } else {
        alert("Invalid choice!");
        return;
    }

    showFood();
};


const showMenu = () => {
    return +(prompt(`
===== FOOD MANAGEMENT SYSTEM =====
1. Add dish
2. Delete dish
3. Display dish list
4. Update dish
5. Search dish
6. Filter  type
7. Total price
8. Sort  price
0. Exit
=================================
Enter your choice:`));
};



const main = () => {
    let running = true;

    while (running) {
        switch (showMenu()) {
            case 1:createFood(); break;
            case 2:deleteFood();break;
            case 3:showFood();break;
            case 4:updateFood();break;
            case 5:searchFood();break;
            case 6:filterType();break;
            case 7:totalPrice();break;
            case 8:sortPrice();break;
            case 0:
                alert("Goodbye!");
                running = false;
                break;
            default:
                alert("Invalid choice!");
        }
    }
};

main();