import dataEntries from "../data/data.json"
const pages = import.meta.glob("../pages/*.js");

const entriesList_obj = [];
let entriesList_length= 0;

let questionList = [];
let answerList =[];

class Entry
{
    #id
    #question
    #answer

    constructor(id, ques, ans)
    {
        this.#id = id;
        this.#question = ques;
        this.#answer = ans;
    }

    get id()
    {
        return this.#id;
    }

    set id(value)
    {
        this.#id = value;
    }

    get question()
    {
        return this.#question;
    }

    set question(value)
    {
        this.#question = value;
    }

    get answer()
    {
        return this.#answer;
    }

    set answer(value)
    {
        this.#answer = value;
    }
}

export async function loadPage(pageID)
{
    const app = document.querySelector("#app");
    const path = `../pages/${pageID}.js`;

    if(!pages[path])
    {
        app.innerHTML = `<h1>404 - Page Not Found</h1>`;
        return;
    }

    const module = await pages[path]();

    app.innerHTML = module.default();
}

export const loadData = () =>
{
    for (const entry of dataEntries)
    {

        const e = new Entry(entry.id, entry.question, entry.answer);
        entriesList_obj.push(e);
    }

    entriesList_length = entriesList_obj.length;
    console.log(entriesList_obj);
    console.log(entriesList_length);

    /*
    Loads the questionList & answerList with nulls to match
    the entriesList_obj's length for future cases.
    */
    for(let i=0; i<entriesList_length; i++)
    {
        questionList.push(null);
        answerList.push(null);
    }
}


//const choicesList = document.querySelector(".choicesList").children;
const choiceContainer = document.querySelector(".choicesContainer");

let checkBtnActive = false;

export const randomizer = () =>
{
    let isOpen = false;

    /*
    Loops in entriesList_obj and randomly assigns both question and answer a random index inside their respective arrays
    
    */
    for(let i =0; i<entriesList_length; i++)
    {
        isOpen = false;

        //Loops until an open Index is found
        while(isOpen ==false)
        {
            //Randomly generates an index
           let index =  Math.floor(Math.random()*entriesList_length);

           /*If the index is empty/null then
            both question and answer will be assigned to it
           */
           if(questionList[index] == null)
            {
                questionList[index] = entriesList_obj[i].question;

                answerList[index] = entriesList_obj[i].answer;
                isOpen= true;
            }
        }
    }

    console.log(questionList);
    console.log(answerList);
}
// randomizer();

const choicesListElement = document.querySelector(".choicesList");

const answerContainerElement = document.querySelector(".answerContainer");

let clickedBtn = null;
let rightCount = 0;
let wrongCount = 0;
let ansIndex;

let currentQuesIndex = 0;

/*
    Technical Issue (12/24): 
    The answerContainer isn't updating with the correct answer.
    But it still registers the right answer on the backend.

    Stylistic Issue: (12/24):
    The buttons sorta throw me off, so I may need to like hide and appear them one at a time or something?
*/
export const randomMode = () =>
{
    const quesHeaderElement = document.querySelector(".questionHeader");

    const quesElement = document.querySelector(".question");

    const choicesList = [null, null, null, null];

    if(currentQuesIndex == entriesList_length)
    {
        return;
    }


    //Set to 1 for testing
    for(let i = currentQuesIndex; i<currentQuesIndex+1; i++)
    {

        quesHeaderElement.textContent = "Question #: " + (i+1);
        quesElement.textContent = questionList[i];
        

        //Randomly assigns the correct answer into indexes from 0 - 3
        ansIndex = Math.floor(Math.random()*4);
        choicesList[ansIndex] = i;

        console.log("Answer Index: " + ansIndex);
        console.log("The Answer in ChoicesList: " + answerList[i]);

        console.log(choicesList);

        //Randomly shoves 3 incorrect answers in unoccupied slots
        for(let j = 0; j<4; j++)
        {
            let randIndex = Math.floor(Math.random()*answerList.length);

            if(choicesList.includes(randIndex))
            {
                j--;
            }
            else if(!choicesList.includes(randIndex) && choicesList[j] == null)
            {
                choicesList[j] = randIndex;
            }

        }
        console.log("Choices List: " + choicesList);

        //Injects the incorrect answers & the answer into respective containers in index.html
        choicesListElement.innerHTML =`
            <button class="choiceBtn" data-id="0">
              (1)<span class="tab"></span>${answerList[choicesList[0]]}
            </button>

            <button class="choiceBtn" data-id="1">
              (2)<span class="tab"></span>${answerList[choicesList[1]]}
            </button>

            <button class="choiceBtn" data-id="2">
              (3)<span class="tab"></span>${answerList[choicesList[2]]}
            </button>

            <button class="choiceBtn" data-id="3">
              (4)<span class="tab"></span>${answerList[choicesList[3]]}
            </button>
        `;
    }


}
// randomMode();

//With these two new let variables, I might remove the focus styling and add the :active styling again??
let choiceBtnClicked = null;
let choiceBtnIndex = 0;

choiceContainer.addEventListener("click", (e)=>
{

    if(e.target.closest(".choiceBtn"))
    {
        choiceBtnClicked = e.target.closest("button");
        choiceBtnIndex = Number(choiceBtnClicked.dataset.id);

        choiceBtnClicked.focus(); //For other platforms

        if(choiceBtnIndex)
        {
            console.log("You got it right!");
            
            //Disables all tbe buttons
            //Prepping styling for next questions
            // for (const btn of choicesListElement.children)
            // {
            //     btn.disabled = true;
            // }

            // //Shows the answer selected
            // choiceBtnClicked.style.color = "blue";
        }

        return;
    }

    if(e.target.closest(".checkBtn"))
    {
        checkBtnActive = true;

        if(choiceBtnClicked !== null)
        {
            if(choiceBtnIndex === ansIndex)
            {
                rightCount++;

                answerContainerElement.style.display = "flex";
                answerContainerElement.innerHTML =`
                    <p>You got it right!!</p>

                    <p class="answerHeader">The answer is: ${answerList[ansIndex]}</p>
                    
                    <p class="rightTxt">Right: ${rightCount} <span class="emoji">✅</span></p>
                    
                    <p class="wrongTxt">Wrong: ${wrongCount} <span class="emoji">❌</span></p>
                `;

            }

            //If the wrong answer is clicked
            else if (choiceBtnIndex !== ansIndex)
            {
                wrongCount++;

                answerContainerElement.style.display = "flex";
                answerContainerElement.innerHTML =`
                    <p>You got it wrong!!</p>

                    <p class="answerHeader">The answer is: ${answerList[ansIndex]}</p>
                    
                    <p class="rightTxt">Right: ${rightCount} <span class="emoji">✅</span></p>
                    
                    <p class="wrongTxt">Wrong: ${wrongCount} <span class="emoji">❌</span></p>
                `;
            }

        }
        else
        {
            answerContainerElement.style.display = "flex";
            answerContainerElement.innerHTML =`
                <p>No Answers Selected...</p>
            `;

            return;
        }
    
    }

    if(e.target.closest(".nextBtn"))
    {

        //Might need to develop this more, to account for stuff I haven't thought of yet
        if(choiceBtnClicked == null)
        {
            answerContainerElement.innerHTML = `
            <p>You must answer the question in order to move on</p>
            `;

            return;
        }
        else
        {
            currentQuesIndex++;
            answerContainerElement.style.display = "none";
            randomMode();
        }
    }


});