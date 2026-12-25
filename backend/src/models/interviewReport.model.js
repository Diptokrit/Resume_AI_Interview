const mongoose = require('mongoose');


/**
 * -job description schema: String
 * -resume text: String
 * -self decription: String
 * -matchScore : Number
 * 
 * 
 * -Technical questions (Array) [{
 *                                  question: "",
 *                                  intention : "",
 *                                  answer : ""
 *                               }]
 * -behavioral questions (Array) [{
 *                                  question: "",
 *                                  intention : "",
 *                                  answer : ""
 *                               }]
 * -skill gaps: (Array) [{
 *                          skill : "",
 *                          severity : {
 *                             type : String,
 *                             enum: ["low", "mrdium", "high"]
 *}
 * }]
 * -preparation plan: Object inside array [{
 *                                          day : Nmber,
 *                                          focus : String,
 *                                          tasks: [String]
 *                                          }]
 */


const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, " Technical question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
},{
    _id: false
})

const behavioralQuestionSchema = new mongoose.Schema({
        question: {
        type: String,
        required: [true, " Behavioral question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
},{
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "Skill is required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "Severity is required"]
    }
},{
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day:{
        type : Number,
        required: [true, "Day is required"]
    },
    focus:{
        type: String,
        required: [true, "Focus is required"]
    },
    tasks:[{
        type: String,
        required: [ true, "Task is required"]
    }]
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, "Job description is required"]
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions: [technicalQuestionsSchema],
    behavioralQuestions : [behavioralQuestionSchema],
    skillGaps : [skillGapSchema],
    preparationPlan : [preparationPlanSchema]

},{
    timestamp : true
})