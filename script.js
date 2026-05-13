// HTMLの要素を取得
const head = document.getElementById("head");
const mainText = document.getElementById("text");
const sentText = document.querySelector(".senttext");
const aiText = document.querySelector(".aitext");
const inputSec = document.getElementById("input-section");
const inputBox = document.getElementById("inputbox");
const submitBtn = document.getElementById("submit");

//送信ボタン押したとき
submitBtn.addEventListener("click", () => {
    showInputDate();
    responseByai();

})

//入力データを画面に表示する関数
function showInputDate() {
    const inputInfo = inputBox.value; //inputに入力された文字データの取得
    
    sentText.innerHTML = inputInfo; //送信した文字データを画面に出力

    return inputInfo;
}

//AIによるジャッジ
function responseByai() {
    const inputInfo = inputBox.value; //inputに入力された文字データの取得

    //返信する文章の配列
    const response = [
    "おはよう",
    "こんにちは",
    "こんばんは"
]

    if (inputInfo.includes("おはよう")) {
        const randomRes = Math.floor(Math.random() * response.length);
        const currentResponse = response[randomRes];

        aiText.innerHTML = currentResponse;
    }

    inputBox.value = "" //inputボックスが空にする
}
