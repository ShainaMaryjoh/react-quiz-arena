
# React Quiz Arena: Answers

Name: Shaina MaryJoh Garciso
GitHub username: shainamaryjoh

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because React Strict Mode runs the effect twice in development. Actually: Two requests appeared in Network.

P2: B, because the file does not exist, so fetch fails. Actually: "Could not load the questions" appeared.

P3: C, because strat is not a valid action. Actually: The Console showed an error.

P4: A, because the selected wrong answer turns red and the correct answer turns green. Actually: Score stayed at 0/120.

P5: B, because the Next button does not exist yet when focus() runs. Actually: Next appeared, but the Console showed a null error.

P6: B, because React runs the cleanup when Timer is removed. Actually: The interval stopped when the game ended.

P7: B, because two intervals run without cleanup in Strict Mode. Actually: Around 2 seconds disappeared per real second.

P8: B, because each custom hook call has its own state. Actually: The other component did not update immediately.

P9: C, because three typed letters can cause six renders in Strict Mode. Actually: Sorting logged around six times.

P10: B, because Header is outside the provider and receives null. Actually: The Console showed an error about reading difficulty.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: The page went blank. giveBonus() ran while rendering. I changed it to onClick={giveBonus}.

Bug 2:The name input lost focus when typing. NameField was inside PlayerCard, causing it to remount after every render. I moved it outside and passed the values as props.

Bug 3:Bug 3: Bonus only added 1 XP instead of 5. The state update used the old XP value. I fixed it using a functional state updater to get the latest value.

Bug 4:Bug 4: The badge did not appear immediately because push() changed the original array. I fixed it by using the spread operator to create a new array.

Bug 5:Bug 5: A 0 appeared before earning a badge because badges.length && returned 0 when the array was empty. I changed it to badges.length > 0 && to prevent this.
