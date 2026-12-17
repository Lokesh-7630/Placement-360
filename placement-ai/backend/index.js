
import {
    startInterview,
    submitAnswer
} from "./adaptiveInterview.js";
import { analyzeSkillGaps } from "./skillGapAnalyzer.js";
import { generateLearningRoadmap } from "./learningRoadmapGenerator.js";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

async function main() {
    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    try {
        // STEP 1: Start interview
        const interview = await startInterview({
            role: "Frontend Developer",
            skills: ["HTML", "CSS", "JavaScript", "React"],
            difficulty: "medium",
            totalQuestions: 3
        });

        console.log("\n================================");
        console.log("       AI MOCK INTERVIEW");
        console.log("================================");

        console.log("Role:", interview.role);
        console.log("Skills:", interview.skills.join(", "));
        console.log("Total Questions:", interview.totalQuestions);

        let questionNumber = 1;
        let completed = false;

        // STEP 2: Interview loop
        while (!completed) {

            console.log(`\n========== QUESTION ${questionNumber} ==========`);

            console.log(interview.currentQuestion.question);

            // STEP 3: Get student's answer
            const studentAnswer = await rl.question(
                "\nYour Answer: "
            );

            if (!studentAnswer.trim()) {
                console.log("Please enter an answer.");
                continue;
            }

            // STEP 4: Evaluate answer
            console.log("\nEvaluating your answer...");

            const result = await submitAnswer(
                interview,
                studentAnswer
            );

            console.log("\n---------- EVALUATION ----------");

            console.log("Score:", result.evaluation.score);
            console.log("Correctness:", result.evaluation.correctness);
            console.log("Understanding:", result.evaluation.understanding);
            console.log("Completeness:", result.evaluation.completeness);
            console.log("Clarity:", result.evaluation.clarity);

            console.log("\nStrengths:");
            result.evaluation.strengths.forEach(item => {
                console.log("- " + item);
            });

            console.log("\nMissing Concepts:");
            result.evaluation.missingConcepts.forEach(item => {
                console.log("- " + item);
            });

            console.log("\nFeedback:");
            console.log(result.evaluation.feedback);

            completed = result.completed;

            if (!completed) {
                console.log("\nNext Difficulty:", result.nextDifficulty);
                questionNumber++;
            }
        }

        // STEP 5: Final report
        console.log("\n================================");
        console.log("       INTERVIEW COMPLETED");
        console.log("================================");

        const history = interview.history;

        const totalScore = history.reduce(
            (sum, item) => sum + item.evaluation.score,
            0
        );

        const averageScore = totalScore / history.length;

        console.log("Questions Answered:", history.length);
        console.log("Average Score:", averageScore.toFixed(2), "/ 100");
        // STEP 6: Analyze student's skill gaps
console.log("\nAnalyzing your technical skills...");

const skillAnalysis = await analyzeSkillGaps(history);

console.log("\n========== SKILL GAP ANALYSIS ==========");

console.log("\nOverall Summary:");
console.log(skillAnalysis.overallSummary);

console.log("\nStrong Areas:");
skillAnalysis.strongAreas.forEach(topic => {
    console.log("- " + topic);
});

console.log("\nWeak Areas:");
skillAnalysis.weakAreas.forEach(topic => {
    console.log("- " + topic);
});

console.log("Personalised Learning Roadmap :")

// STEP 7: Generate personalized learning roadmap

console.log("\nGenerating your learning roadmap...");

const roadmap = await generateLearningRoadmap({
    role: interview.role,
    skills: interview.skills,
    skillAnalysis,
    durationDays: 7
});

console.log("\n========== PERSONALIZED LEARNING ROADMAP ==========");

console.log(roadmap.summary);

roadmap.learningPlan.forEach(day => {

    console.log(`\nDAY ${day.day}: ${day.topic}`);

    console.log("Objective:", day.objective);

    console.log("Activities:");

    day.activities.forEach(activity => {
        console.log("- " + activity);
    });

    console.log("Practice Task:", day.practiceTask);
});

console.log("\nFinal Advice:");
console.log(roadmap.finalAdvice);
skillAnalysis.recommendations.forEach(item => {
    console.log("\nTopic:", item.topic);
    console.log("Priority:", item.priority);
    console.log("Reason:", item.reason);
    console.log("Action:", item.action);
});

        console.log("\nThank you for attending the interview!");

    } catch (error) {
        console.error("\nInterview Error:", error.message);
    } finally {
        rl.close();
    }
}

main();
