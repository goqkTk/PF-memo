const memoList = document.getElementById('memoList');
const addButton = document.getElementById('addButton');
const modal = document.getElementById('modal');
const saveBtn = document.getElementById('saveBtn');
const closeBtn = document.getElementById('closeBtn');
const modalTitle = document.getElementById('modalTitle');
const modalContentText = document.getElementById('modalContentText');

// 모달 열기
addButton.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// 모달 닫기
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    modalTitle.value = '';
    modalContentText.value = '';
});

// 메모 불러오기
async function loadMemos() {
const res = await fetch('/api/memos');
const memos = await res.json();
memoList.innerHTML = '';
memos.forEach(memo => {
    const div = document.createElement('div');
    div.className = 'memo';
    div.innerHTML = `
        <h4>${memo.title}</h4>
        <p>${memo.content}</p>
        <div class="actions">
            <button class="edit" onclick="editMemo(${memo.id}, '${memo.title}', '${memo.content}')">수정</button>
            <button class="delete" onclick="deleteMemo(${memo.id})">삭제</button>
        </div>
    `;
    memoList.appendChild(div);
});
}

// 메모 추가
saveBtn.addEventListener('click', async () => {
    const title = modalTitle.value;
    const content = modalContentText.value;
    if (!title || !content) return alert('제목과 내용을 입력해주세요.');

    await fetch('/api/memos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content })
    });

    modal.style.display = 'none';
    modalTitle.value = '';
    modalContentText.value = '';
    loadMemos();
});

// 메모 수정
async function editMemo(id, oldTitle, oldContent) {
    const title = prompt('제목 수정:', oldTitle);
    const content = prompt('내용 수정:', oldContent);
    if (title && content) {
        await fetch(`/api/memos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content })
        });
        loadMemos();
    }
}

// 메모 삭제
async function deleteMemo(id) {
    if (confirm('정말 삭제하시겠습니까?')) {
        await fetch(`/api/memos/${id}`, { method: 'DELETE' });
        loadMemos();
    }
}

loadMemos();