### 12/24/26 (Thu)
- Got Random Mode fully working: random question, 4 unique answer choices, correct answer placed in a random slot

- Fixed duplicate incorrect answers in the choices list (duplicate check + slot retry)

- Added the Check button: shows right/wrong feedback and keeps a running score

- Added the Next button: moves to the next question, and blocks skipping if nothing has been selected

- Random Mode is a bit of a mess, but I hope once the randomMode is functional and correct as well as getting Write Mode wrapped ups since that'll be the easiest I can go back through and get rid of the nonesense. Random Mode is the hardest to get through but once done, everything else should be smooth sailing. (Fingers-crossed)

**Known issues**
- **Technical:** `answerContainer` doesn't update with the correct answer, though the right answer still registers on the backend
 
- **Technical:** the selected answer isn't cleared after Next, so the following question can be checked or skipped without picking anything

- **Technical:** Check can be clicked repeatedly on the same question, which inflates the score

- **Stylistic:** answer buttons feel distracting; considering revealing them one at a time


### 12/23/26 (Wed)
- Built the front-end structure for Randomizer Mk.2

- Started Random Mode: injects a real question with placeholder (blank) answers

- Laid out the Home and Write Mode pages (static for now, not hooked up to real questions yet)

**Next steps**
- Fix the technical issues above

- Add an end screen with the final score (Next currently does nothing visible after the last question)

- Turn page routing back on and link the Home buttons to each mode

- Hook Write Mode up to the real questions