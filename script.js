// Danh sách từ vựng của bạn (Thêm từ mới vào đây)
const vocabularyList = [
    { word: "Apple", meaning: "Quả táo", example: "I eat an apple." },
    { word: "Computer", meaning: "Máy tính", example: "My computer is new." },
    { word: "Success", meaning: "Thành công", example: "Hard work brings success." },
    // Bạn có thể thêm dòng mới ở đây theo mẫu trên
];

let currentIndex = 0;
const cardElement = document.getElementById('card');
const wordElement = document.getElementById('word');
const meaningElement = document.getElementById('meaning');
const exampleElement = document.getElementById('example');

// Hàm hiển thị nội dung thẻ
function updateCard() {
    const currentVocab = vocabularyList[currentIndex];
    wordElement.textContent = currentVocab.word;
    meaningElement.textContent = currentVocab.meaning;
    exampleElement.textContent = currentVocab.example;

    // Nếu thẻ đang lật mặt sau, thì úp lại mặt trước
    if (cardElement.classList.contains('is-flipped')) {
        cardElement.classList.remove('is-flipped');
    }
}

// Hàm lật thẻ
function flipCard() {
    cardElement.classList.toggle('is-flipped');
}

// Hàm chuyển từ tiếp theo
function nextCard() {
    if (currentIndex < vocabularyList.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0; // Quay lại từ đầu
    }
    updateCard();
}

// Hàm quay lại từ trước
function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = vocabularyList.length - 1;
    }
    updateCard();
}

// Khởi chạy lần đầu
updateCard();
