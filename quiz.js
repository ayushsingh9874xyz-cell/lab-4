let quizQuestions = [
    {question:"what is the capital of france?", answer:"paris"},
    {question:"2+2?", answer:"4"},
    {question:"color of the sky?", answer:"blue"},
    {question:"HTML stands for?", answer:"hypertext markup language"},
    {question:"css is used for?", answer:"styling"}
]

function runQuiz(){
    let score = 0

    for (let i=0;i<quizQuestions.length;i++){
        let q = quizQuestions[i]
        let userAns = prompt(q.question)
        if(!userAns){ userAns = ""}

        let cleaned = userAns.toLowerCase().trim()

        if(cleaned == q.answer){
            alert("correct")
            score++
        } else {
            alert("wrong, its: " + q.answer)
        }
    }

    alert("final score: " + score + "/" + quizQuestions.length)
}

runQuiz()
