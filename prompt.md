# Project: Smart Medicine Passport
## Interactive Frontend Prototype for University Assignment

### 1. Project Objective

Build a premium, modern, fully responsive and interactive frontend website named "Smart Medicine Passport".

This is a university assignment project.

IMPORTANT: This project requires ONLY frontend development and an interactive demonstration. A real backend, database, API, server authentication or production deployment infrastructure is NOT required.

The website should look and behave like a professional healthcare SaaS application.

Follow the concept and functionality described in the supplied Smart Medicine Passport university assignment PDF.

The primary objective is to demonstrate how patients can save prescriptions, track medicine schedules, receive reminders and share relevant medicine records with authorized partner pharmacies through QR Codes.

### 2. Technology

Preferred stack:
- Laravel Blade (if an existing Laravel project is available)
- HTML5
- CSS3
- Bootstrap 5 or custom CSS
- Vanilla JavaScript
- SweetAlert2
- Lucide Icons
- QR Code JavaScript library
- HTML5 QR Scanner library (optional camera-based scanning)

Do not use Vue.js or React.

Do not introduce unnecessary frameworks.

If no Laravel project exists, inspect the environment and choose the simplest suitable frontend setup.

### 3. Design Direction

Create a premium healthcare SaaS design.

Color palette:
- Primary Navy: #193653
- Teal: #15958E
- Background: #F1F7F8
- White: #FFFFFF
- Accent Orange: #F2A65A

Design requirements:
- Professional typography.
- Modern dashboard layouts.
- Clean sidebar navigation.
- Responsive header.
- Beautiful statistics cards.
- Modern tables.
- Consistent buttons.
- Rounded cards.
- Subtle shadows.
- Smooth hover effects.
- Professional empty states.
- Loading and success feedback.

The design should feel like a real commercial healthcare platform, not a basic student HTML project.

### 4. Public Website

Create the following pages:

1. Home
2. About Us
3. How It Works
4. Benefits
5. Contact
6. Login
7. Registration

Home page sections:
- Hero section
- Smart Medicine Passport introduction
- Main features
- How it works
- Patient benefits
- Pharmacy benefits
- Responsible antibiotic use
- Call to action
- Footer

### 5. Patient Dashboard

Create a fully interactive Patient Dashboard.

Include:
- Welcome message
- Total prescriptions
- Active medicines
- Today's medicine schedule
- Upcoming reminders
- Follow-up reminders
- Patient QR Code preview
- Recent prescription history

Sidebar:
- Dashboard
- My Prescriptions
- Upload Prescription
- My Medicines
- Medicine Schedule
- My QR Code
- Profile
- Logout

### 6. Prescription Management

Implement:
- Prescription list
- Prescription details modal/page
- Upload prescription image
- Upload PDF
- Image preview
- File information
- Sample prescription data
- Add and delete demo prescriptions

Use JavaScript and LocalStorage to maintain demo data.

Do not implement real OCR or claim that uploaded prescriptions are medically verified.

### 7. Medicine Management

Implement:
- Medicine list
- Medicine details
- Add medicine
- Edit medicine
- Delete medicine
- Dosage display
- Frequency display
- Duration
- Start date
- End date
- Doctor's instructions

Use sample medicine data.

All medicine instructions must be presented as doctor-provided information.

Do not generate treatment recommendations or change medicine dosages automatically.

### 8. Medicine Schedule & Reminder

Create an interactive schedule interface.

Include:
- Today's schedule
- Morning, afternoon and evening sections
- Upcoming reminders
- Reminder time
- Reminder status
- Mark as taken demo action

Use sample data only.

Display browser notifications only when permission is explicitly granted. Otherwise show in-app notifications.

Make it clear that this is a demonstration, not a real medical notification service.

### 9. Patient QR Code

Create a dedicated My QR Code page.

Requirements:
- Generate a QR Code using a unique demo patient identifier.
- Display patient name and demo ID.
- Allow downloading the QR image.
- Allow printing the QR Code.
- Include instructions for partner pharmacies.

Never encode personal medical information directly inside the QR Code.

Use a demo identifier or non-sensitive demo token.

### 10. Pharmacy Dashboard

Create a separate Pharmacy Dashboard.

Sidebar:
- Dashboard
- Scan Patient QR
- Patient Records
- Access History
- Pharmacy Profile
- Logout

Dashboard content:
- Total scans
- Recent patient access
- Recent activities
- Pharmacy status

### 11. QR Scanner

Create an attractive QR scanner interface.

Requirements:
- Camera scanning if browser permissions and hardware are available.
- Demo scan mode as a fallback.
- Include a sample patient QR scan button.
- Show scanning result.
- Navigate to Patient Record page after successful demo scanning.

Do not pretend that a real patient database or external verification service exists.

### 12. Patient Record for Pharmacy

After a successful demo scan, display a sample patient record.

Include:
- Patient name
- Demo patient ID
- Prescription history
- Relevant medicine details
- Prescription dates
- Medicine instructions

Add a visible "Demo Data" label.

Only demonstrate authorized access to sample patient information.

### 13. Admin Dashboard

Create a separate Admin Dashboard.

Include:
- Total patients
- Total pharmacies
- Pending pharmacy approvals
- Total prescriptions
- Recent activities
- Patient management table
- Pharmacy management table
- Approval/rejection demo buttons
- Activity logs

Use realistic sample data.

### 14. Demo Authentication

No real server authentication is required.

Create frontend demo login with three roles:

Patient:
patient@demo.com

Pharmacy:
pharmacy@demo.com

Admin:
admin@demo.com

Demo password:
password123

After login, redirect users to their respective dashboards.

Implement role-based frontend navigation and logout.

Clearly mark this as demo authentication, not production security.

### 15. LocalStorage

Use LocalStorage for:
- Demo login session
- Prescription demo records
- Medicine demo records
- Reminder statuses
- Pharmacy approval status
- Demo activities

Include a Reset Demo Data option for presentation purposes.

Do not store real medical information.

### 16. Important Functional Requirements

Every major button should work.

Examples:
- Login and logout
- Navigation
- Form validation
- Prescription upload preview
- Add/edit/delete medicine
- QR Code generation
- QR Code download
- QR scanning or simulated scanning
- Modal dialogs
- Reminder status updates
- Pharmacy approval actions
- Search and filtering
- Responsive sidebar

Avoid decorative buttons that do nothing.

### 17. Suggested Demo Data

Create fictional data for:
- 5 patients
- 3 pharmacies
- 8 prescriptions
- 10 medicine records
- 5 reminder records

Use fictional names and information.

### 18. Development Instructions

Work in phases.

Phase 1: Inspect project and determine the existing structure.

Phase 2: Set up global design system and reusable layouts.

Phase 3: Build public website.

Phase 4: Build login and registration interfaces.

Phase 5: Build patient dashboard.

Phase 6: Build prescription and medicine management.

Phase 7: Build medicine schedule and reminders.

Phase 8: Build QR generation and scanner demo.

Phase 9: Build pharmacy dashboard and patient record.

Phase 10: Build admin dashboard.

Phase 11: Implement LocalStorage and all interactive actions.

Phase 12: Test all pages, links, forms, responsive layouts and demo workflows.

Complete and test each phase before proceeding.

### 19. Final Quality Requirements

- No backend or database.
- No unnecessary APIs.
- No broken navigation.
- No non-functional major buttons.
- No placeholder lorem ipsum content.
- No inconsistent design.
- No horizontal overflow on mobile.
- No real patient information.
- All major demo interactions must work.

### 20. Final Presentation Scenario

The website must support this demonstration:

1. Open the Home page.
2. Login as a Patient.
3. View Patient Dashboard.
4. Upload a sample prescription.
5. View medicine records.
6. Open Medicine Schedule.
7. View personal QR Code.
8. Logout.
9. Login as Pharmacy.
10. Open QR Scanner.
11. Scan or simulate scanning the sample patient QR.
12. View the sample patient's relevant medicine records.
13. Logout.
14. Login as Admin.
15. Show Admin Dashboard and management interfaces.

The final result should be a polished, professional and fully interactive frontend prototype suitable for a university project presentation.

Start by inspecting the existing project. Then prepare the implementation plan and execute it phase by phase.