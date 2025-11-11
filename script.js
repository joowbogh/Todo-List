const input = document.getElementById("input-task");
const btn = document.querySelector(".btn");
const list = document.getElementById("list-items");

function inp() {
  // ! بضيف المهة
  let text = input.value;

  // * بتاكد ان في قيمة
  if (!text) {
    alert("انت لازم تضيف قيمة");
  } else {
    // TODO: بنشاء ul,li,span
    let ul = document.createElement("ul");
    let li = document.createElement("li");
    let span = document.createElement("span");
    // ? بخزن قيمة
    li.innerHTML = text;
    span.innerHTML = "&times;";
    // ? يعمل قائمة
    list.appendChild(ul);
    ul.appendChild(li);
    li.appendChild(span);
  }
  // ? مسح input
  input.value = "";
  // ! عرض البينات المحفوط
  setInp();
}

// ! بشغل الزرار
btn.addEventListener("click", inp);

// ? بيتاكد ان المهمة تمت ولا لا و مسح
list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("Check");
    // ! عرض البينات المحفوط
    setInp();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    // ! عرض البينات المحفوط
    setInp();
  }
});

// * تشغيل الدالة عن طريق enter
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    inp();
  }
});
// ! حفظ القامة في Local Storage
function setInp() {
  localStorage.setItem("Lists", list.innerHTML);
}

// * عرض القامة من Local Storage
function getInp() {
  list.innerHTML = localStorage.getItem("Lists");
}
getInp();
