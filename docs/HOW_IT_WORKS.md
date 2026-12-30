# How it works

## 1. Check-in
- A QR code printed at the entrance opens a Google Form.
- Fields: name, mobile, email, role applied for, years of experience, resume link (optional).

## 2. Queue number
- On submit, an Apps Script form trigger adds the row to the **Queue** sheet.
- It gives the next free number for the day (1, 2, 3 …) and sets status = *Waiting*.
- The candidate receives an email: *"Thank you for checking in. Your number is 14. We will email you when it is your turn."*

## 3. HR panel
- The HR sheet shows the queue: number, name, role, check-in time, status.
- After each interview HR clicks **Done**.

## 4. Calling the next candidates
When HR marks a candidate *Done*:
1. The first *Waiting* candidate becomes *Called* and gets: **"Please come in now – room / desk X."**
2. The candidate after that gets: **"You're next – please be ready near the room."**

## 5. End of day
- Every candidate has a time stamp, a number and a status (Waiting / Called / Done).
- HR filters the sheet for shortlisting and follow-up.

## Status flow
`Waiting → Called → Done`
