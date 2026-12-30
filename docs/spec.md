# Apophatic Faith: v1 specification

Status: v1 is built. The owner's review of the entries is still open.

## Problem

Orthodox Christians hear the names of heresies but often can't say what was wrong with each
teaching. The app teaches this by negation, in an educational and entertaining way: it presents
a heresy as if it were true and the user finds the error.

**Users:** Orthodox people, mostly on phones. English only.

**Success:** someone finishes a 10-question quiz, learns at least one distinction they didn't
know, and wants another round.

## Scope

- **Home:** heresy of the day, quiz launcher, link to the dictionary.
- **Quiz:** three types and two modes, with an explanation after every question.
- **Results:** score, missed questions linked to their dictionary entries, and the Christ scene
  after a failed "Know by heart" quiz.
- **Dictionary:** searchable, filterable by era or council. Each entry gives what was taught, why
  it was rejected, what false conclusions it leads to, the Orthodox teaching, a quote from a Father or council, when, where and by whom it was condemned, and sources.
- **Settings:** timer normal, extended or off.

**Non-goals:** accounts, saved scores, leaderboards, backend, other languages, offline install,
sound.

## Quiz rules

Each quiz has 10 questions. 7 or more correct is a pass.

| Quiz type                 | With hints                        | Know by heart |
| ------------------------- | --------------------------------- | ------------- |
| Orthodox or heresy?       | 1 guess, hint available first     | 1 guess, 30 s |
| Find the flaw (4 options) | 3 guesses, a hint after each miss | 1 guess, 20 s |
| Name the heresy (search)  | 5 guesses, a hint after each miss | 1 guess, 40 s |

- "Orthodox or heresy?" has its own statements. True and false ones both give reasons and are of similar
  length. After a false one, the answer shows where its reasoning slips.
- "Name the heresy" offers no list. Names that begin with what the user types appear as they type.
- "With hints" has no time limit. Running out of time counts as a wrong answer.
- The timer setting can extend the limits or turn them off (WCAG 2.2.1).
- A correct answer counts as one point however many guesses it took.

## Failure scene

Only after a failed "Know by heart" quiz: a traditional, public-domain icon of Christ rises slowly
from the bottom of the screen with the words "I never knew you" (Matthew 7:23), followed by a
gentle "Return and learn" button. With `prefers-reduced-motion` it appears without movement.

## Content

- **Councils:** the seven ecumenical councils, plus Constantinople 879–880, the Palamite councils
  (1341–51), Jerusalem 1672 and Constantinople 1872.
- Heresies rejected without a council (e.g. Marcionism) say so: "rejected by the Fathers, c. 144".
- Later teachings such as the filioque are included, but the app describes the teaching and never
  labels today's Catholics, Protestants or Oriental Orthodox as heretics.
- 30–40 entries, drafted with sources to check against. The project owner reviews every entry. Until then it has
  `reviewed: false` and shows an "Unreviewed" label.

## Key decisions

| Decision          | Choice                                        | Why                                                 |
| ----------------- | --------------------------------------------- | --------------------------------------------------- |
| Architecture      | Client only                                   | No shared data or secrets                           |
| Content           | One typed data file, questions beside entries | Easy to review; quiz and dictionary cannot disagree |
| Routing           | Hash links, e.g. `#/dictionary/arianism`      | GitHub Pages has no rewrites                        |
| Heresy of the day | Derived from the date                         | Same for everyone, no server                        |
| Storage           | `localStorage`, timer setting only            | Scores are not saved in v1                          |

## Stack

Bun 1.5, TypeScript, Preact, vanilla CSS. GitHub Actions checks and deploys to GitHub Pages.

## Milestones

1. **Playable slice:** 8 heresies covering all seven ecumenical councils, "Name the heresy" with
   hints, their dictionary entries, deployed. Done when it can be played on a phone. The owner
   reviews every entry; work continues in the meantime.
2. **All quiz types and "Know by heart":** timer, settings, failure scene.
3. **Full content:** 30–40 entries. Done when every entry has been reviewed. 32 are written; the
   owner approved them all on 2026-12-30.
4. **Polish:** heresy of the day, ornament, accessibility and performance checks.
