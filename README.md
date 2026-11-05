# Speaking Journal

A daily one-minute recording diary with prompts, to make speaking English a habit.

Part of the [GRE and TOEFL Study Suite](https://github.com/Apurba94/gre-toefl-study-suite): 100 free study apps for the TOEFL iBT and more. It works offline, as a Windows program or in the browser.

## Download and run

- **Windows:** download `Speaking Journal.exe` from the [latest release](https://github.com/Apurba94/toefl-speaking-journal/releases/latest) and open it. Nothing to install. It opens in its own window and saves your progress in your user folder.
- **Browser:** open it online in the suite's web edition at https://gre-toefl-study-suite.vercel.app/apps/toefl-speaking-journal/ . Progress stays in that browser.
- **From source:** `python launcher.py` (Python 3.10 or later, no packages needed).

## What it does

Speaking every day, even for one minute, builds confidence faster than an hour once a week. Each day this journal gives you a prompt, records your answer, and keeps it with the date, so you can listen to how your English sounded a month ago. Recordings stay on this computer.

Sections: Today, Entries, Progress, About.

## How to use it

1. Open the journal once a day and read **Today**'s prompt.
2. Record up to one minute. Speak naturally; mistakes are fine.
3. Listen to old entries in **Entries** to hear your progress.

## Good to know

- All questions, passages and definitions were written for this suite. None are official ETS questions. For official practice, use the materials on ets.org.
- It follows the GRE General Test as shortened in September 2023 and the TOEFL iBT as updated in January 2026. Formats change, so check ets.org before your test.
- Feedback on writing and speaking counts things a program can count honestly, such as length and linking words. It does not give an official score.
- Not endorsed by or affiliated with ETS. GRE and TOEFL are registered trademarks of ETS.

## For developers

The app is plain HTML and JavaScript in `web/`, run by a small Python launcher that serves it on 127.0.0.1 only and needs a secret token for saving. Tests: `node --test "tests/*.test.js"` (23 tests) and `python -m unittest discover -s tests`. Build the .exe with `python build_exe.py`.

Built with AI assistance (Claude Code). MIT licence. By JANIN A APURBA.
