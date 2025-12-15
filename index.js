const elUserList = document.querySelector(".js-user-list");

const elNameSortBtn = document.querySelector(".js-sort-name");
const elNameSortRevBtn = document.querySelector(".js-sort-name-rev");

const elAgeSortBtn = document.querySelector(".js-sort-age");
const elAgeSortRevBtn = document.querySelector(".js-sort-age-rev");

const users = [
    { firstname: "Ali", lastname: "Karimov", age: 22 },
    { firstname: "Vali", lastname: "Tursunov", age: 19 },
    { firstname: "Jamshid", lastname: "Rasulov", age: 25 },
    { firstname: "Malika", lastname: "Xolmatova", age: 21 },
    { firstname: "Sarvar", lastname: "Olimov", age: 28 }
];

function handleRenderUsers(arr) {
    elUserList.innerHTML = '';
    for (let user of arr) {
        elUserList.innerHTML += `
         <li>
            <h3>To‘liq ism: ${user.firstname} ${user.lastname}</h3>
            <p>Yosh: ${user.age}</p>
         </li>
        `;
    }
}

handleRenderUsers(users);

// A → Z
elNameSortBtn.addEventListener("click", () => {
    users.sort((a, b) => a.firstname.localeCompare(b.firstname));
    handleRenderUsers(users);
});

// Z → A
elNameSortRevBtn.addEventListener("click", () => {
    users.sort((a, b) => b.firstname.localeCompare(a.firstname));
    handleRenderUsers(users);
});

// Yosh ↑
elAgeSortBtn.addEventListener("click", () => {
    users.sort((a, b) => a.age - b.age);
    handleRenderUsers(users);
});

// Yosh ↓
elAgeSortRevBtn.addEventListener("click", () => {
    users.sort((a, b) => b.age - a.age);
    handleRenderUsers(users);
});
