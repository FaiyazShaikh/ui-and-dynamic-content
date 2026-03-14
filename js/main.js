
    const itemInput = document.getElementById('itemInput');
    const addBtn = document.getElementById('addBtn');
    const itemList = document.getElementById('itemList');
    const feedback = document.getElementById('feedback');

    function addItem() {
        const value = itemInput.value.trim();

        if (value !== "") {
            const li = document.createElement('li');
            li.textContent = value;
            itemList.appendChild(li);
            feedback.textContent = "";
            itemInput.value = "";
            itemInput.focus();

        } else {
            feedback.textContent = "Nothing entered!";
        }
    }

    addBtn.addEventListener('click', addItem);

    itemInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addItem();
        }
    });
