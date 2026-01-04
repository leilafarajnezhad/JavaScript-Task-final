let sortState = {
  field: null,
  order: "asc",
};

//sort

function fetchPayments() {
  let url = "http://localhost:3000/transactions";

  if (sortState.field) {
    url += `?_sort=${sortState.field}&_order=${sortState.order}`;
  }

  axios.get(url)
    .then(res => {
      allpaymentsData = res.data;
      renderPayment(allpaymentsData, filters);
    })
    .catch(err => console.log(err));
}

function fetchPayments() {
  let sortedData = [...allpaymentsData];

  if (sortState.field === "price") {
    sortedData.sort((a, b) =>
      sortState.order === "asc"
        ? a.price - b.price
        : b.price - a.price
    );
  }

  if (sortState.field === "date") {
    sortedData.sort((a, b) =>
      sortState.order === "asc"
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date)
    );
  }

  renderPayment(sortedData, filters);
}


const priceHeader = document.querySelector("#sort-price");
const dateHeader = document.querySelector("#sort-date");

// dateHeader.addEventListener("click", () => {
//   if (sortState.field === "date") {
//     sortState.order = sortState.order === "asc" ? "desc" : "asc";
//   } else {
//     sortState.field = "date";
//     sortState.order = "asc";
//   }

//   updateArrow(dateHeader);
//   fetchPayments();
// });

// priceHeader.addEventListener("click", () => {
//   if (sortState.field === "price") {
//     sortState.order = sortState.order === "asc" ? "desc" : "asc";
//   } else {
//     sortState.field = "price";
//     sortState.order = "asc";
//   }

//   updateArrow(priceHeader);
//   fetchPayments();
// });

function handleSort(field, header) {

  sortState.field = field;
  sortState.order = sortState.order === "asc" ? "desc" : "asc";

  updateArrow(header);
  fetchPayments();
}

priceHeader.addEventListener("click", () => handleSort("price", priceHeader));
dateHeader.addEventListener("click", () => handleSort("date", dateHeader));



function updateArrow(activeHeader) {

  document.querySelectorAll(".arrow").forEach(arrow => {
    arrow.classList.remove("active", "desc");
  });

  const arrow = activeHeader.querySelector(".arrow");
  arrow.classList.add("active");

  if (sortState.order === "desc") {
    arrow.classList.add("desc");
  }
}







const searchInput = document.querySelector("#search");
const paymentsBody = document.querySelector("#payments-body");
// const selectedSortPrice = document.querySelector("#sort-price");
// const selectedSortDate = document.querySelector("#sort-date");

let allpaymentsData = [];
const filters = {
  searchItems: "",
};
document.addEventListener("DOMContentLoaded", () => {
axios
  .get("http://localhost:3000/transactions")
  .then((res) => {
    
    allpaymentsData = res.data;
    renderPayment(allpaymentsData, filters);
  })
  .catch((err) => console.log(err));

});

function renderPayment(pays, filters) {
  paymentsBody.innerHTML = "";

  const filterPayments = pays.filter((pay) =>
    String(pay.refId).includes(filters.searchItems)
  );

  if (filterPayments.length === 0) {
    paymentsBody.innerHTML = `
      <tr>
        <td colspan="5">تراکنشی یافت نشد</td>
      </tr>
    `;
    return;
  }
  filterPayments.forEach((item, index) => {
    //creat
    //content
    //append to dom
    const paymentsTr = document.createElement("tr");
    const isIncrease = item.type === "افزایش اعتبار";
    paymentsTr.innerHTML = `
        <td>${index + 1}</td>
        <td class="${isIncrease ? "success" : "error"}">
        ${item.type}
        </td>
        <td>${item.price.toLocaleString()}</td>
        <td>${item.refId}</td>
        <td>${new Date(item.date).toLocaleDateString("fa-IR")}</td>
    `;
    paymentsBody.appendChild(paymentsTr);

  });
}

searchInput.addEventListener("input", (e) => {
  filters.searchItems = e.target.value.trim();
  renderPayment(allpaymentsData, filters);
});

const loadBtn = document.getElementById("loadBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");


loadBtn.addEventListener("click", function () {
  page1.classList.add("hidden"); // مخفی کردن صفحه 1
  page2.classList.remove("hidden"); // نمایش صفحه 2
  fetchPayments();
});
