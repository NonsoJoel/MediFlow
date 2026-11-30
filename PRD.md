**DEPARTMENT:** SOFTWARE ENGINEERING GROUP E

**COURSE CODE:** BU-COS 209

**COURSE TITLE:** INNOVATIONS IN WED DESIGN AND DEVELOPMENT

**PROJECT GROUP:** PROJECT GROUP 2

**GROUP MEMBERS**

- Osuoza Nonso Joel – 25/0288
- Osita Maduabuchukwu Daniel – 25/1187
- Senchi Talatu John – 25/1464
- Ubani-Ukoma Matachi – 25/0353
- Popoola Bright Oluwanifemi – 25/0106
- Showole Pelumi Flourish – 25/1066
- Emeka Prince Odilamma – 25/2258

**PRODUCT REQUIREMENT DOCUMENT (PRD)**

**PRODUCT NAME:** MEDIFLOW

**PRODUCT OVERVIEW**

MediFlow is an online web portal aimed at making medical health processes more seamless and convenient for patients and hospital staff by enabling the booking of appointments and filling out of basic symptoms beforehand to help improve the treatment process. Built for campus and clinical healthcare environments, the portal connects pre-visit patient scheduling and symptom reporting directly with clinical workflows so consultations are faster, better organized, and more accurate.

**PROBLEM STATEMENT**

Many medical help centers are usually met with the following problems:

**\- Overcrowding and long queues:** Unregulated walk-in arrivals and manual check-ins lead to congested waiting areas and slow patient flow.

**\- Delays in services:** Lack of advance appointment scheduling and pre-visit symptom information creates bottlenecks across reception, triage, and consultation.

**\- Inability to get the necessary treatment:** Patients may face delays reaching the appropriate care unit or securing timely medical attention.

**\- Time wasting:** Both patients and hospital staff lose valuable time due to repetitive intake procedures, manual record sorting, and extended waiting times.

**\- Patients being brought to hospital for minor symptoms due to lack of proper information:** Without accessible guidance on basic symptoms, patients visit medical centers for minor issues that could be assessed or triaged beforehand.

**BUSINESS OBJECTIVES:**

1\. Increase Revenue: The product should help the business generate more income through sales, subscriptions, or other payment methods.

2\. Improve Customer Satisfaction: The product should meet customers' needs, provide a good user experience, and solve their problems effectively.

3\. Increase Market Share: The product should help the business attract more customers and compete successfully with other businesses in the market.

4\. Reduce Operational Costs: The product should reduce unnecessary expenses by automating tasks and improving business processes.

5\. Improve Efficiency and Productivity: The product should help employees complete tasks faster, reduce manual work, and improve overall performance.

6\. Attract New Customers: The product should introduce services or features that encourage new customers to use the business.

7\. Retain Existing Customers: The product should encourage existing customers to continue using the product through quality services and regular improvements.

8\. Improve Brand Reputation: The product should build trust and create a positive image of the business among customers and the public.

9\. Ensure Business Growth: The product should support the expansion of the business into new markets and create opportunities for future development.

10\. Gain Competitive Advantage: The product should offer unique features or better services that make the business stand out from competitors.

**TARGET USERS**

1\. PATIENTS: The system is design so that lecturers, students and anyone who is in need of medical aid can register and access their medical information.

2\. HOSPITAL STAFF MEMBERS: These are hospital workers who use the system to manage patient records and other hospital activities on a daily basis.

3\. DOCTORS AND CONSULTANTS: They can use the system to attend to patients, recommending treatment and updating patient medical records.

**STAKEHOLDERS**

1\. PATIENTS: The system is designed to give patients a smooth and easy experience when accessing their medical records or carrying out other operations.

2\. HOSPITAL STAFF: They are the workers who will use the system for the daily hospital operation such as registering patients and managing their records.

3\. HOSPITAL ADMINISTRATION: They are the people who will use the system to oversee the general operation and ensure proper management of staff and patients records.

4\. BOARD OF DIRECTORS: They are the people who take important decisions on clinic matters and will tell the developers what the system needs to help improve hospital operations.

5\. PHARMACEUTICAL STAFF: These are the people who will use the system to check and manage patient's prescriptions.

6\. RECEPTIONIST: These are the first people the patients come in contact with. They will use the system for patient registration, appointments booking and direct them to the right medical personnel like the Pharmacy.

# USER STORIES

User stories describe the features of the system from the perspective of the people who will use it. They explain what users want to do and why they want to do it. The main users of the online hospital portal are patients and hospital staff.

## A. Patient User Stories

1. As a patient, I want to create an account and log in so that I can access the hospital portal.
2. As a patient, I want to book an appointment online so that I do not have to visit the hospital physically just to schedule one.
3. As a patient, I want to select my preferred doctor and available appointment time so that I can schedule a convenient visit.
4. As a patient, I want to fill in my basic symptoms before my appointment so that the doctor can understand my condition beforehand.
5. As a patient, I want to view my appointment details so that I can keep track of my scheduled visits.
6. As a patient, I want to cancel or reschedule an appointment when necessary.
7. As a patient, I want to receive appointment confirmations and reminders so that I do not forget my scheduled visit.

## B. Hospital Staff User Stories

8. As a hospital staff member, I want to log in securely so that I can access the portal.
9. As a receptionist, I want to view and manage patient appointments so that scheduling is properly organised.
10. As a doctor, I want to view patients' submitted symptoms before their appointments so that I can prepare for consultations.
11. As a hospital staff member, I want to view patient information so that I can provide better assistance.
12. As an administrator, I want to manage doctor profiles and appointment availability so that patients can book available time slots.

**FUNCTIONAL REQUIREMENTS**

1\. User Registration and Login

The system should provide a registration and login feature that allows both patients and hospital staff to create accounts and securely access the portal.

\* Patients should be able to register by providing necessary information such as their full name, age, gender, email address, phone number, and other relevant details.

\* Hospital staff should be able to register using their staff identification details and other required credentials.

\* The system should generate a unique patient identification number for every newly registered patient to make identification and record retrieval easier.

\* Registered users should be able to log into their accounts using their usernames or email addresses and passwords.

\* The system should verify login details before granting access to the portal.

\* Users should be able to log out of their accounts when they are done using the system.

\* The system should provide a password recovery option for users who forget their login credentials.

\* Different users should have access to different features depending on their roles. For example, patients should be able to view their personal records, while doctors should be able to access the medical records of patients assigned to them.

2\. Appointment Booking

The system should allow patients to book medical appointments online without necessarily having to visit the hospital physically to make a reservation.

\* Patients should be able to select their preferred appointment date and time.

\* Patients should be able to choose their preferred doctor or consultant based on the medical service they require.

\* The system should display available appointment dates and time slots to patients.

\* Patients should be able to provide a brief description of their reason for booking an appointment.

\* After a successful booking, the system should generate an appointment confirmation containing the appointment date, time, doctor, and other relevant details.

\* Patients should be able to view their upcoming and previously booked appointments.

\* The system should allow patients to cancel or reschedule appointments when necessary, provided the hospital's booking rules permit it.

\* The system should automatically update appointment records whenever a booking is created, cancelled, or rescheduled.

\* The system should prevent multiple patients from booking the same doctor's time slot.

3\. Notification of Available Appointment Slots

The system should provide information about available appointment slots to help patients select convenient consultation times and prevent unnecessary waiting.

\* The system should display the available appointment slots for each doctor or consultant.

\* It should automatically update the availability of time slots whenever an appointment is booked, cancelled, or rescheduled.

\* Patients should be able to see time slots that are already occupied and those that are still available.

\* The system should notify patients when their preferred appointment slot becomes available, where such a notification feature is supported.

\* Doctors and consultants should be able to view their appointment schedules and identify available or occupied periods.

\* The system should prevent patients from selecting time slots that have already been booked by another patient.

\* Patients should receive notifications when their appointments are successfully confirmed, cancelled, or rescheduled.

4\. Online Doctor's Appointment

The system should provide an online consultation feature that enables patients to communicate with doctors or consultants remotely without necessarily being physically present in the hospital.

\* Patients should be able to request virtual consultations with available doctors or consultants.

\* The system should provide a means of connecting patients with their assigned doctors through an online consultation platform.

\* Patients should be able to view the details and schedules of their online consultations.

\* Doctors should be able to review the patient's submitted symptoms and relevant medical history before the consultation begins.

\* The system should allow doctors to communicate medical advice and recommendations to patients during or after the consultation.

\* Where necessary, doctors should be able to recommend physical hospital visits for patients who require further medical examination or treatment.

\* The system should allow patients to receive information about their consultation status.

\* The system should provide a way for patients and doctors to access the details of completed online consultations.

5\. Accurate and Secure Storage of Patient Records

The system should provide a centralized database where patients' medical information and records can be stored, organized, and accessed by authorized hospital personnel.

\* The system should store patients' personal information, medical history, symptoms, diagnoses, prescriptions, and other relevant medical details.

\* Every patient's medical records should be linked to their unique patient identification number to prevent confusion between different patients.

\* Doctors and authorized hospital staff should be able to add new medical information to a patient's record whenever treatment or consultation takes place.

\* The system should automatically save newly entered patient information and updates to existing records.

\* Only authorized personnel should be permitted to view or modify sensitive medical records according to their assigned roles.

\* The system should maintain accurate records of patients' medical information to reduce errors caused by manual documentation.

\* The system should prevent unauthorized users from editing, deleting, or accessing confidential patient information.

\* Previous medical information should be preserved when new records are added so that the patient's medical history remains available.

\* The system should provide a record of important changes made to patient information, including the staff member responsible for the changes.

6\. Easy Retrieval of Patients' Past Medical Records

The system should allow authorized users to quickly retrieve patients' previous medical records whenever they are needed for diagnosis, consultation, or treatment.

\* Doctors should be able to retrieve a patient's medical history using the patient's unique identification number.

\* Authorized hospital staff should be able to search for patient records using relevant details such as the patient's name or identification number.

\* The system should display the correct patient's information when a valid identification number is entered.

\* Doctors should be able to view previous diagnoses, prescriptions, treatments, laboratory results, and other available medical information.

\* The system should organize medical records according to dates and types of medical services received.

\* Patients should be able to view their own medical history through their personal accounts, subject to the hospital's access policies.

\* The system should make it easier for doctors to compare previous and current medical information when making treatment decisions.

\* The system should display an appropriate error message when a record cannot be found or when incorrect identification details are provided.

7\. Interconnection of Medical Histories during Hospital Transfers

The system should support the secure sharing and transfer of relevant patient medical information between hospitals when a patient is referred or transferred to another medical facility.

\* The system should provide a means of preparing and sharing a patient's medical history when a hospital transfer is necessary.

\* Authorized hospital personnel should be able to access and prepare the relevant medical records required for the transfer.

\* The system should allow important information such as previous diagnoses, prescriptions, allergies, treatment history, and laboratory results to be included in the transferred records.

\* Patient consent or other appropriate authorization should be obtained before medical information is shared with another hospital, in accordance with applicable policies.

\* The receiving hospital should be able to access the shared medical information through an approved and secure process.

\* The system should ensure that transferred records remain associated with the correct patient identification details.

\* The system should maintain a record of when medical information is shared, the hospital receiving it, and the personnel responsible for authorizing the transfer.

\* The system should ensure that sharing medical information does not result in the loss or alteration of the patient's original medical records.

8\. Breakdown of Available Medical Services

The system should provide patients with information about the different medical services and facilities available within the hospital so that they can easily identify the appropriate service for their needs.

\* The system should display a list of medical services offered by the hospital.

\* Each service should have a brief description explaining its purpose and the type of medical attention it provides.

\* Patients should be able to view relevant information about available departments, doctors, consultants, and specialists.

\* The system should provide information about the requirements or procedures involved in accessing particular medical services.

\* Patients should be able to identify the appropriate department or medical professional based on the type of health issue they are experiencing.

\* The system should display relevant information about service availability and operating schedules where applicable.

\* Hospital administrators or authorized staff should be able to add, edit, or update information about the medical services offered.

\* The system should ensure that displayed service information remains updated and accurate.

9\. Patient Symptom Reporting

The system should allow patients to provide information about their symptoms before their appointments so that doctors can have a better understanding of their health complaints before consultation.

\* Patients should be able to fill out a digital symptom reporting form through the portal.

\* The form should allow patients to describe their symptoms, when they started, their severity, and any other relevant details.

\* Patients should be able to indicate whether they have experienced similar symptoms in the past.

\* The system should save submitted symptom information and attach it to the patient's medical record.

\* Doctors should be able to review the submitted symptoms before or during the patient's consultation.

\* Patients should be able to update their symptom information when necessary before the appointment.

\* The system should provide a confirmation after a symptom report has been successfully submitted.

\* The system should allow doctors to use the submitted information as a reference during diagnosis and treatment.

10\. Prescription Management

The system should allow doctors to record and manage the medications prescribed to patients during consultations.

\* Doctors should be able to enter prescription details into the patient's medical record.

\* Prescription details should include the medication name, dosage, frequency, duration, and other necessary instructions.

\* The system should save prescriptions under the correct patient's identification number.

\* Patients should be able to view their prescribed medications through their personal accounts.

\* Doctors should be able to review previous prescriptions when attending to returning patients.

\* Authorized pharmaceutical staff should be able to access relevant prescription details for medication processing.

\* The system should allow doctors to update prescription information when changes in treatment are necessary.

11\. Patient Billing and Payment Information

The system should provide a billing feature that allows patients to view the financial breakdown of medical services received.

\* The system should generate a breakdown of charges associated with consultations, medical procedures, laboratory tests, and other services administered.

\* Patients should be able to view the total amount payable for the services they have received.

\* Authorized hospital staff should be able to generate and update patient bills based on the services provided.

\* The system should maintain billing records for each patient.

\* Patients should be able to view previous billing information and outstanding payments.

\* The system should display payment status, indicating whether a bill is paid, partially paid, or outstanding.

\* The system should provide a confirmation or receipt when a payment is successfully recorded.

\* The system should ensure that billing calculations accurately reflect the services administered.

12\. Appointment and Medical Record Management for Hospital Staff

The system should provide hospital staff with the necessary tools to manage patient information, appointments, and other administrative activities.

\* Receptionists should be able to register new patients and update their basic information.

\* Authorized staff should be able to view and manage appointment schedules.

\* Doctors should be able to access the medical records of patients assigned to them.

\* Doctors should be able to update patients' diagnoses, treatment details, and prescriptions after consultations.

\* Hospital administrators should be able to manage staff accounts and assign appropriate access privileges.

\* The system should allow authorized staff to retrieve patient information when needed.

\* Staff should be able to monitor appointment statuses, including pending, confirmed, completed, and cancelled appointments.

\* The system should ensure that information entered by hospital personnel is properly saved and associated with the correct patient.

**NON-FUNCTIONAL REQUIREMENTS**

Non-functional requirements describe the standards the Campus Web Clinic must meet to operate effectively. While functional requirements explain what the system does, non-functional requirements focus on how well it performs. They cover important aspects such as security, performance, reliability, maintainability and usability.

Since the portal will handle students' personal information, medical records and appointment schedules, it must be designed to provide a dependable and convenient experience for both students and hospital staff. The following requirements will guide the quality and performance of the system.

**1\. User Authentication**

The system must have a secure login process that ensures only registered and authorized users can access the portal. Each user should have unique login details, including a username and password, while hospital staff should also be identified through their assigned staff IDs.

The system should support two-step verification as an additional security measure and provide a password recovery option for users who forget their login details. Access should also depend on the user's role. Students should only be able to manage their own appointments and personal records, while doctors should have access to patient information required for consultations. Receptionists should be able to manage patient registration and appointment schedules, while administrators should have access to system management functions.

Users should also be automatically logged out after a period of inactivity to prevent unauthorized access to accounts left open on shared devices.

**2\. User Data Privacy and Security**

The system must protect the personal information and medical records of all registered users. Since students will provide details about their health, symptoms and medical history, such information must remain confidential and accessible only to authorized personnel.

Access to patient records should be based on staff responsibilities. Receptionists checking in students, for instance, should be able to view registration and appointment details without necessarily having access to their complete medical histories. Doctors, on the other hand, should be able to retrieve relevant medical information when attending to patients.

Security measures such as data encryption should be used to protect information both when it is stored and when it is transferred through the portal. The system should also maintain records of important activities involving patient information and carry out regular backups to reduce the risk of losing medical records.

**3\. Database Capacity and Simultaneous User Access**

The database should be capable of storing and managing large amounts of information, including student profiles, medical histories, appointment schedules, prescriptions and staff records.

It should support multiple users accessing the portal at the same time without significantly affecting its performance. During busy clinic hours, several students may be trying to book appointments while doctors and receptionists are also retrieving or updating patient information.

The system must also prevent double booking. Once an appointment slot has been successfully assigned to a student, another student should not be able to book that same slot with the same doctor. As the number of students using the portal increases, the database should be able to accommodate additional users and records without requiring major changes to the system.

**4\. Reliability and Seamless Operation**

The portal should function consistently without frequent crashes, errors or unexpected interruptions. Activities such as logging in, booking appointments, submitting symptoms and retrieving medical records should work as expected.

When a student completes an appointment booking, the system must save the details correctly and display a confirmation. It should not leave the student uncertain about whether the booking was successful.

The system should also handle unexpected situations properly. If a user loses their internet connection while submitting information or encounters a server error, a clear message should be displayed instead of technical error codes. Recovery measures should also be available to restore normal operations after temporary interruptions without affecting previously saved records.

**5\. Simplicity and User-Friendliness**

The portal should have a simple and well-organized interface that students and hospital staff can understand without requiring advanced technical knowledge.

Important sections such as registration, appointment booking, symptom reporting and medical history should be clearly labelled and easy to locate. Instructions should also be straightforward, allowing first-time users to navigate the portal with little or no assistance.

The appointment booking process should follow a logical sequence, allowing a student to select an available date and time, provide the necessary information and confirm the appointment without going through unnecessary steps. The system should also display clear messages when an action is completed or when required information is missing.

The layout must be responsive so that the portal can be accessed and used properly on mobile phones, tablets and computers.

**6\. Maintainability and System Updates**

The system should be designed in a way that makes it easy for developers to identify errors, carry out maintenance and introduce improvements after deployment.

Its different features should be properly organized so that changes to one part of the system do not unnecessarily affect other parts. If a problem occurs with appointment booking, developers should be able to identify and correct it without disrupting functions such as user registration or medical record management.

Proper technical documentation should also be maintained to help developers understand how the system works and make future modifications. The portal should be flexible enough to accommodate new features, additional staff roles and changes in the clinic's operations as the needs of the university evolve.

**7\. Fast Response Time and Performance**

The portal should respond to users' requests within a reasonable amount of time. Pages should load properly, and activities such as logging in, searching for patient records, checking available appointment slots and submitting symptoms should not take unnecessarily long.

Its performance should remain stable even when several students and hospital staff members are using it simultaneously. A receptionist retrieving a student's record during a busy clinic period, for instance, should not experience significant delays simply because other users are accessing the portal.

Developers should ensure that the system is properly optimized through efficient programming and database management. Loading indicators should also be provided when an operation requires additional processing time so users know that their requests are being handled.

**8\. Offline Access to the System and User Records**

The system should provide limited offline access to selected information where possible, particularly when users experience temporary internet connection problems on campus.

Previously loaded information, such as confirmed appointment details, may remain accessible on a user's device even when the connection is lost. However, activities that require current information from the hospital database, including booking new appointments, checking doctor availability and updating medical records, must require an active internet connection.

Where offline form entry is supported, the information should be stored securely and synchronized with the main database once connectivity is restored. The system should validate such information before saving it to prevent duplicate entries or conflicts with existing records.

# SCOPE AND PRIORITIES

The scope defines what the system will and will not do. Priorities help determine which features are most important and should be developed first.

## A. Project Scope

The online hospital portal will focus on making appointment booking and basic patient information collection easier.

## Features Included in the System (In Scope)

- Patient registration and login.
- Online appointment booking.
- Selection of doctors and available appointment dates.
- Submission of basic symptoms before appointments.
- Viewing, cancelling and rescheduling appointments.
- Staff access to patient appointments and submitted symptoms.
- Appointment confirmation and notifications.
- Management of doctors' schedules by authorized staff.

## Features Not Included in the System (Out of Scope)

- Online payment of hospital bills.
- Online diagnosis or prescription of medication.
- Emergency medical services.
- Video consultations between patients and doctors.
- Full electronic medical record management.
- Delivery of medications to patients.

## B. Feature Priorities

The features can be prioritised using three levels:

| **Priority** | **Meaning**                                           |
| ------------ | ----------------------------------------------------- |
| High         | Essential features needed for the portal to function. |
| Medium       | Important features that improve the user experience.  |
| Low          | Additional features that can be introduced later.     |

| **Feature**                             | **Priority** |
| --------------------------------------- | ------------ |
| Patient registration and login          | High         |
| Online appointment booking              | High         |
| Doctor availability and selection       | High         |
| Basic symptom submission                | High         |
| Staff appointment management            | High         |
| Viewing appointment details             | High         |
| Appointment cancellation/rescheduling   | Medium       |
| Appointment reminders and notifications | Medium       |
| Doctor profile management               | Medium       |
| Online payment                          | Low          |
| Video consultations                     | Low          |

Note: Online payment and video consultations are listed as low priority because they are outside the initial project scope and may be considered for future versions.

**ACCEPTANCE CRITERIA**

1\. Proper Authentication Outcomes:

The system should be able to give the proper results for whenever a wrong or right username or password is inputted into the portal login page. Therefore;

- When a wrong username or password is inputted – It should give out an error message and refresh the page to allow for a second attempt.
- When a correct username and password is inputted – The user should be given access to he's account and all the services given to the particular account type.

2\. User Registration should contain the right information:

Whenever a new account is created for a staff or patient, all information regarding the user should be stored as it is without any alteration.

The account type of the patient and hospital staffs have different authorizations, therefore the account type along with its restrictions and authorizations should be the same as what was specified during the registration process.

3\. Proper Patient Billing

All the services used by the patients should be properly recorded and the calculated bill by the system must reflect these services. Therefore, the patients should be charged for exactly what services they use, nothing less and nothing greater.

4\. Accurate Medical Record Storage

Whatever medical record which is inputted into the system should be storage properly without alteration and it should be stored under the right user ID, to ensure easier retrieval processes.

5\. Accurate Medical Record Calling

After the records are properly stored by the system, whenever it is called upon by the system through the user's ID, the system should be able to give the right records should the right user. For example if the system calls for the records of Mr. Samuel, it should not give the records of Mrs. Elizabeth instead it should return the records of Mr. Samuel as requested.

6\. Proper Consultation/Appointment Scheduling

The system must be able to give an accurate represent of all the available scheduling slots for appointments and consultation without missing any form of information. This must be ensured in the system to prevent double booking (where two or more appointment times clash causing an inconvenience among patients) or under utilizations of available appointment slots.

**ASSUMPTIONS AND OPEN QUESTIONS**

**Assumptions**

1\. Most users with try accessing the system through their phones.

2\. The payment services would support bank transfer along with card payments.

3\. All patients would be made aware of their login details by the hospital.

4\. Not all patients would book appointments from the online portal, some may book physically with the hospital.

5\. Hospital staffs would be properly trained on how the system operates with respect to their allocation positions or jobs or specializations.

6\. The user interface would be basic enough for patients to understand. It would also contains a simplistic online user guide for those who may need assistance.

7\. The database would able to accommodate all the users, not matter the number.

8\. Majority of users would have access to the internet.

9\. Most patients would prefer a physical consultation compared to an online consultation.

**Open Questions**

1\. Should an offline mode be integrated due to areas with high network complications?

2\. How many different currencies should be accepted by the payment page?

3\. Should a secondary security pin be integrated in case users forget their login details?

4\. Should AI be the primary customer services platform before human assistance?

5\. Would patients be able to adequately describe their medical symptoms through the online platform?

6\. How can records validity be proven?