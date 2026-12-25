![Smart Attend: college attendance over Bluetooth](assets/banner.png)

# Smart Attend

Smart Attend takes college attendance over Bluetooth. A teacher starts a class, the students in the room mark themselves present, and the teacher sees each name appear. It works with or without internet.

**[See it in action on the website](https://balax-24.github.io/Internzz_attendance/)**

[![Release](https://img.shields.io/github/v/release/balax-24/Internzz_attendance?include_prereleases&label=release&color=0a55ea)](https://github.com/balax-24/Internzz_attendance/releases)
![Platform](https://img.shields.io/badge/platform-Android%207.0%2B-0a55ea)
![Built with Flutter](https://img.shields.io/badge/built%20with-Flutter-0a55ea)

## Download

Smart Attend is two apps. Version 4.3.1 is a **pre-release** for testing.

| App | For | Most phones (64-bit) | Older phones (32-bit) |
|---|---|---|---|
| **Internzz Campus** | Students and parents | [Download](https://github.com/balax-24/Internzz_attendance/releases/download/v4.3.1/Internzz-Campus-4.3.1-arm64.apk) | [Download](https://github.com/balax-24/Internzz_attendance/releases/download/v4.3.1/Internzz-Campus-4.3.1-arm32.apk) |
| **Internzz Management** | Staff, admins and owners | [Download](https://github.com/balax-24/Internzz_attendance/releases/download/v4.3.1/Internzz-Management-4.3.1-arm64.apk) | [Download](https://github.com/balax-24/Internzz_attendance/releases/download/v4.3.1/Internzz-Management-4.3.1-arm32.apk) |

You need Android 7.0 or later, Bluetooth, and an account from a college that uses Smart Attend.

<details>
<summary><b>Installing, or moving from an older version</b></summary>

**If you have 4.3.0:** open the downloaded file and update. You stay signed in, and nothing below is needed.

**New phone, or a version before 4.3.0:**

1. Open the downloaded file. If Android asks, allow your browser to install apps.
2. If you have an older version, open its Outbox and let everything sync. Then uninstall it.
3. Install the new app, sign in, and allow Bluetooth, location and notifications.
4. Students who used an older version: sign-in will say your account is locked to your original device. Ask a staff member to use **Reset phone binding** on your account, then sign in again. This is needed once, because 4.3.0 introduced a new permanent signing key.
5. Students: register your face again while you have internet. Face data is stored only on the phone, so uninstalling removes it.

Teachers and students in the same class must both use 4.3.0 or later. Older versions cannot find their classes. Use 4.3.1 where you can, because it fixes marking problems in 4.3.0.

</details>

## How a class works

```mermaid
sequenceDiagram
    participant T as Teacher's phone
    participant S as Student's phone
    participant C as College server
    T->>S: Class code over Bluetooth
    S->>S: Student marks attendance
    S->>T: Presence code over Bluetooth
    T->>T: Name shows as Present
    T->>S: "Received by your teacher"
    Note over T,S: Everything above works with no internet
    T-->>C: Class and manual marks sync when online
    S-->>C: Attendance syncs when online
    C-->>C: Final check of phone, class and face result
```

Marks received over Bluetooth are labelled "via Bluetooth" on the teacher's screen until the server confirms them. The server always makes the final decision.

## Features

**Students and parents**
- Mark attendance, and see when the teacher's phone has received it
- Attendance history, percentages and analytics
- Leave, on-duty and correction requests
- A parent view of the linked student's attendance

**Teachers**
- Live present and absent list during class, online or offline
- Manual Present, Absent or On Duty for any student
- The class keeps running with the screen off, and returns after an app restart
- Class summary, reports, fines and leave approvals

**Admins and owners**
- Students, staff, subjects and colleges
- Face registration approvals, suspicious activity and audit logs
- A web portal for the same work on a computer

## Protection against proxy attendance

| Check | What it does |
|---|---|
| Bluetooth class code | The student's phone has to pick up the teacher's phone to mark |
| Phone binding | Each student account is tied to one phone |
| Face verification | Compares the student with their registered face |
| Server validation | Checks the phone, class code and time before accepting a mark |
| Audit log | Records sensitive changes for admins to review |

## Built with

| Part | Technology |
|---|---|
| Mobile apps | Flutter, with a native Android service in Kotlin for the class beacon |
| Offline storage | SQLite on the phone, with a queue that syncs later |
| Face matching | Google ML Kit and MobileFaceNet (TensorFlow Lite), on the phone |
| Backend | Supabase: PostgreSQL with row-level security, and Edge Functions |
| Notifications | Firebase Cloud Messaging |
| Web portal | Next.js |

## Testing status

Version 4.3.1 passes 140 automated tests. The offline class flow was also tested on a Samsung phone in airplane mode, with a laptop acting as the second device.

Still to be tested: a full class syncing to the live server, a face-verified mark on this version, a classroom with many phones, and iPhone.

## Check your download

Every app from 4.3.0 onwards is signed with the same key. Its SHA-256 certificate fingerprint is:

```text
89:99:8A:3F:AA:62:4B:FC:08:97:78:2C:BC:43:3B:1B:EE:56:8A:51:E6:95:47:CC:AB:E6:DB:9C:B7:53:72:EF
```

To check a file, run `apksigner verify --print-certs <file>.apk`.

## About

Smart Attend is a final-year project by [Balaharish](https://balaharish.netlify.app) ([@balax-24](https://github.com/balax-24)). This repository holds the downloads and release notes. The source code is in a private repository.

Found a problem? [Open an issue](https://github.com/balax-24/Internzz_attendance/issues). Please leave out names, register numbers and photos of students.

See the [changelog](CHANGELOG.md) for what changed in each version.
