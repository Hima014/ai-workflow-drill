# AI-Assisted Workflow Drill

## Feature

I built a simple Settings Form for a React application. The form includes Name, Email, Theme selection, Notifications, and a Save button.

## Round One (Vague Prompt)

For the first attempt, I used a very simple prompt:

"Build a settings form for my React app."

The AI generated a working form but provided minimal guidance. The code worked but lacked detailed validation, accessibility considerations, and structured planning. I spent more time reviewing the generated code to understand what it had created.

## Round Two (Detailed Prompt)

For the second attempt, I started a completely new AI conversation and provided detailed project requirements, constraints, expected behavior, accessibility requirements, verification steps, and testing instructions.

The AI first explained the implementation plan before generating code. The final implementation included better validation, cleaner structure, accessibility improvements, and a clearer testing process.

## Comparison

Compared to the vague prompt, the detailed prompt produced more organized code with fewer manual corrections. The generated solution included proper labels, validation messages, disabled submit behavior, and better code readability.

Although writing the detailed prompt took more time, it significantly reduced debugging and review time.

## AI Mistake I Caught

In the first version, the generated form did not properly validate all required fields before allowing submission. I identified this during testing and noted it during the comparison.

## What I Learned

A detailed prompt with clear constraints, expected behavior, and verification instructions produces higher-quality results. Using an implementation plan before coding also makes AI-generated code easier to review and maintain.