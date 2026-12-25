# Changelog

## 4.3.1 (pre-release, 25 December 2026)

**Fixed**
- The student app could find a class that had already ended.
- After a class was cancelled and started again, a student could see "Already saved" and could not mark the new class.
- Face bypass stayed on for the teacher's next class. It now lasts for one class only.
- The Outbox did not count items that were being retried.

**Updating from 4.3.0:** install over it. You stay signed in.

## 4.3.0 (pre-release, 25 December 2026)

Smart Attend is now two apps: **Internzz Campus** for students and parents, and **Internzz Management** for staff, admins and owners.

**New**
- Two-way offline attendance: the teacher sees who is present, and the student sees that the teacher received it, with no internet.
- A class summary with present and absent students, available offline.
- Classes run in the background, continue with the screen off, and return after an app restart.
- Class lists are saved each day so a class can start offline.

**Fixed**
- Losing internet could close the staff dashboard and stop the class beacon.
- Some offline marks were never sent, and the app did not show it.
- Marks made with face bypass were refused by the server.
- The same section in two different years could share one class code.
- Attendance could show "0 of 0" after a failed request.

**Before you update**
- Uninstall older versions first. This version uses a new permanent signing key.
- Teachers and students must update together.
- Staff need to use **Reset phone binding** once for each student who used an older version, or that student cannot sign in.
- Students need to register their face again, with internet.

## 4.1.2 (2 May 2026)

- Analytics page.
- Push and real-time notifications.
- Outbox for offline sync.

## 3.0 (5 April 2026)

## 2.0 (28 March 2026)
