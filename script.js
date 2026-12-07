
let faqs = [];

fetch("faq.json")
    .then(response => response.json())
    .then(data => {
        faqs = data;
    })
    .catch(error => {
        console.log("Unable to load FAQs", error);
    });

function sendMessage() {

    let input = document.getElementById("user-input");
    let question = input.value.trim().toLowerCase();

    if (question === "") return;

    let chatBox = document.getElementById("chat-box");

    chatBox.innerHTML +=
        `<div class="user-message">${question}</div>`;

    let answer = "Sorry, I don't know the answer. Please contact the college office.";

    for (let faq of faqs) {
        if (faq.keywords.some(keyword =>
            question.includes(keyword.toLowerCase())
        )) {
            answer = faq.answer;
            break;
        }
    }

    chatBox.innerHTML +=
        `<div class="bot-message">${answer}</div>`;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}
