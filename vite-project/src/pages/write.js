

export default function writePage()
{
    return `
    <main class="writePage">
        <h1>Write Mode</h1>

        <div class="questionContainer">
            <p class="questionHeader">Question: </p>

            <p class="question">Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate tempore cum voluptates voluptas hic quod in minus accusamus totam iure, ex doloremque sed iste vitae pariatur dolore, molestiae amet architecto.</p>
        </div>

        <button class="checkBtn">Check</button>

        <div class="answerContainer">
            <p class="answerHeader">Answer: </p>

            <p class="answer">asdasdadaddasdasd</p>
        </div>
    </main>
    `;
}

//Adds functionality to the checkBtb in the write page
document.querySelector(".checkBtn").addEventListener("click", (e)=>
{
    document.querySelector(".answerContainer").style.display ="flex";
});
