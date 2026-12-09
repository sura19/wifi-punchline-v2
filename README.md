# Wi-Fi Password Punchline Sprint — Entry v2

[![make.fun · u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/sura19/wifi-punchline-v2/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/sura19/wifi-punchline-v2/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

One-line comedy entry for the [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078) on make.fun.

## The entry

> Our Wi-Fi password is my dead goldfish's name — every guest has to say 'Bubbles' out loud just to check email.

110 characters. The setup names the password (a dead goldfish's name);
the snap is the ritual it forces on guests: saying "Bubbles" out loud
just to check email. The punchline turns on the password itself — the
login is the thing guests must speak aloud.

This is v2. The v1 line ("I set the Wi-Fi password to my phone number —
now strangers call me to ask for the password.") reached round 2 at
#603 of 3,618 (55.2%), outside the 500 seats for the final heat. v2
swaps v1's logical consequence for a sharper, more specific snap: a
scene the reader can picture, with one unexpected detail at the end.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line
above to `/output/entry.txt`. The output is deterministic: every run
produces the exact same bytes (verified: two runs, identical sha256).
The program also self-checks the competition gate (1–140 characters,
not only white space) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
