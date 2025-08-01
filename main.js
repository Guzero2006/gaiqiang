// 存储枪械改装代码的数据
let gunData = [];

// 初始化函数
function init() {
  loadData();
  setupEventListeners();
  renderTable();
}

// 从localStorage加载数据
function loadData() {
  const savedData = localStorage.getItem("deltaGunCodes");
  if (savedData) {
    gunData = JSON.parse(savedData);
  }
}

// 设置事件监听器
function setupEventListeners() {
  document
    .getElementById("gunForm")
    .addEventListener("submit", handleFormSubmit);
  document.getElementById("filterGun").addEventListener("input", filterGuns);

  // 监听改装类型选择变化
  document.getElementById("gunNote").addEventListener("change", function () {
    const customNoteInput = document.getElementById("customNote");
    customNoteInput.style.display = this.value === "自定义" ? "block" : "none";
    if (this.value !== "自定义") {
      customNoteInput.value = "";
    }
  });
}

// 筛选枪械
function filterGuns() {
  const filterText = document.getElementById("filterGun").value.toLowerCase();
  renderTable(filterText);
}

// 处理表单提交
function handleFormSubmit(event) {
  event.preventDefault();

  const gunName = document.getElementById("gunName").value;
  const gunCode = document.getElementById("gunCode").value;
  let gunNote = document.getElementById("gunNote").value;

  if (gunNote === "自定义") {
    gunNote = document.getElementById("customNote").value || "自定义";
  }

  // 添加到数据数组
  gunData.push({
    name: gunName,
    code: gunCode,
    note: gunNote,
  });

  // 保存数据
  saveData();

  // 重新渲染表格
  renderTable();

  // 重置表单
  event.target.reset();
}

// 保存数据到localStorage
function saveData() {
  localStorage.setItem("deltaGunCodes", JSON.stringify(gunData));
}

// 渲染表格
function renderTable(filterText = "") {
  const tableBody = document.getElementById("gunTableBody");
  tableBody.innerHTML = "";

  const filteredData = gunData.filter((gun) =>
    gun.name.toLowerCase().includes(filterText.toLowerCase())
  );

  filteredData.forEach((gun, index) => {
    const row = document.createElement("tr");

    // 枪械名称单元格
    const nameCell = document.createElement("td");
    nameCell.textContent = gun.name;
    row.appendChild(nameCell);

    // 改装代码单元格
    const codeCell = document.createElement("td");
    codeCell.textContent = gun.code;
    row.appendChild(codeCell);

    // 改装类型单元格
    const noteCell = document.createElement("td");
    noteCell.textContent = gun.note;
    row.appendChild(noteCell);

    // 操作单元格
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "删除";
    deleteBtn.addEventListener("click", () => deleteGun(index));
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    // 复制单元格
    const copyCell = document.createElement("td");
    const copyBtn = document.createElement("button");
    copyBtn.textContent = "复制";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard
        .writeText(gun.code)
        .then(() => alert("改装代码已复制到剪贴板"))
        .catch((err) => console.error("复制失败:", err));
    });
    copyCell.appendChild(copyBtn);
    row.appendChild(copyCell);

    tableBody.appendChild(row);
  });
}

// 删除枪械记录
function deleteGun(index) {
  gunData.splice(index, 1);
  saveData();
  renderTable();
}

// 当DOM加载完成后初始化应用
document.addEventListener("DOMContentLoaded", init);
