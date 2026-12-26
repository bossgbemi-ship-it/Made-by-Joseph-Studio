# 07. Homework First, Every Screen Last

## Homework, before any design

Treat every brief, paid or not, as a client whose business you are about to run.

1. **Read everything they gave you.** Transcripts and notes hold asks that the short brief leaves out. List each ask and tick it off at the end.
2. **Name the business problem.** Not "a new gallery" but "people cannot choose". One sentence each, three at most.
3. **Look at who solved it already.** Two direct competitors and two from another industry.
4. **Find evidence for the big idea.** A field experiment beats a survey, and a survey beats an opinion. Open the source and read it. If a page does not give a number, do not give one either.
5. **Write down what stays.** Their recognizable look is an asset. Improve the way it works before you change the way it looks.
6. **Finish with a one page case.** What each part is for, what you would measure first, what is real and what is a sample.

## Every screen, before launch

Nobody should ever think "this would be better on my phone" or "this would be better on a computer".

| Screen | Size | What usually breaks |
| :--- | :--- | :--- |
| Small phone | 320 x 568 | The main button slips under the navigation |
| Phone | 390 x 760, 430 x 932 | Labels wrap to three lines |
| Phone on its side | 844 x 390 | Everything. It needs its own layout: picture left, controls right |
| Tablet upright | 820 x 1180 | A stretched phone. Use columns |
| Tablet on its side | 1180 x 820 | Touch targets sized for a mouse |
| Laptop | 1366 x 680 | Floating panels cover headings |
| Monitor | 1920 x 1080 | Fine if the laptop is fine |
| Ultrawide | 3440 x 1440 | Content lost in the middle |
| 4K television | 3840 x 2160 | Text too small to read from a sofa |

- **Size in rem, not pixels.** Keep pixels for hairlines and breakpoints. Then one line scales the whole layout for walls and televisions: `@media(min-width:1700px){html{font-size:clamp(16px,min(.94vw,1.68vh),64px)}}`
- **Check height as well as width.** A phone on its side is wide and still a phone.
- **Turning the phone keeps your place.** Rotate in the middle of a page and confirm the same item is showing.
- **Try every way of moving.** Mouse wheel one notch at a time, trackpad, scrollbar, arrow keys and finger. Pages that snap can trap a mouse wheel: one notch moves a little and springs back. Test over the fixed top bar too.
- **Scrolling is free unless the client's own site locks it.** Leave the next thing peeking in so people know there is more.
- **Page changes stay smooth.** No frame longer than about 60 milliseconds on a normal laptop.

Run `node automation/scripts/screens.mjs <url> [more urls]`. It takes a picture at all ten sizes and fails if anything runs off the side. Then look at every picture. The script finds overflow, not ugliness.
