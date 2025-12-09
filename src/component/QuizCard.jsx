import React from 'react';
import {useState, useEffect} from 'react';

const quizQuestions = [
    {
      text: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      answerIndex: 3,
    },
    {
      text: "What does CSS stand for?",
      options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style Sheets",
        "Colorful Style Sheets",
      ],
      answerIndex: 1,
    },
    {
      text: "Which HTML tag is used to define an unordered list?",
      options: ["<ul>", "<ol>", "<li>", "<list>"],
      answerIndex: 0,
    },
    {
      text: "Inside which HTML element do we put the JavaScript?",
      options: ["<script>", "<javascript>", "<js>", "<code>"],
      answerIndex: 0,
    },
    {
      text: "Which company developed the React library?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answerIndex: 1,
    },
    {
      text: "What keyword is used to declare a constant in JavaScript?",
      options: ["let", "var", "const", "static"],
      answerIndex: 2,
    },
    {
      text: "Which property is used in CSS to change text color?",
      options: ["font-color", "color", "text-color", "background-color"],
      answerIndex: 1,
    },
    {
      text: "Which HTTP status code means 'Not Found'?",
      options: ["200", "301", "404", "500"],
      answerIndex: 2,
    },
    {
      text: "What does JSON stand for?",
      options: [
        "JavaScript Object Notation",
        "Java Source Open Network",
        "JavaScript Open Namespace",
        "Java Serialized Object Notation",
      ],
      answerIndex: 0,
    },
    {
      text: "Which of these is NOT a JavaScript framework?",
      options: ["React", "Angular", "Vue", "Django"],
      answerIndex: 3,
    },
];
  
const [selectedIndex, setSelectedIndex] = useState(null);
const [submitted, setSubmitted] = useState(null);

export default function QuizCard(){
    return(
        <h1>QuizCard Component</h1>
    )
}