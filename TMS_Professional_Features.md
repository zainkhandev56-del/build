# TMS Professional Features & Pre-Delivery Checklist

This document outlines the professional touches and advanced features discussed for the Transport Management System (TMS) before the final delivery to the client.


## 2. Admin Settings & Password Management
**Status:** ⏳ Pending Implementation
- Add a "Settings" or "Profile" screen exclusively for the Admin.
- Create a secure UI to allow the client to update the default Admin password.
- Hash the new password using `bcrypt` and securely store it in the database.

## 3. Dashboard Analytics & Data Visualization
**Status:** ⏳ Pending Implementation
- Enhance the current static operator dashboard with high-end, visual graphs.
- Use `Recharts` or `Chart.js` to display "Weekly Revenue", "Bilty Volume Trends", or "Pending Cash Recovery" visualizations.

## 4. Automated SQL Backups (Cron Scheduling)
**Status:** ⏳ Pending Implementation
- Integrate `node-cron` in the Node.js backend.
- Schedule an automatic daily Postgres export (`pg_dump`) to a specific external/hidden path (e.g., `D:/TMS_Backups/`) every night at 11:59 PM.
- Reduces dependency on the manual "Backup" button and safeguards against hardware failures without user intervention.

## 5. UI/UX Polish & Debouncing
**Status:** ⏳ Pending Implementation
- Replace native browser `alert()` and `confirm()` dialogue boxes with a professional Toast notification system (e.g., `react-toastify` or `sonner`).
- Implement `Debounce` (e.g., 500ms delay) on search inputs across Bilty and Voucher tables to reduce unnecessary backend API thrashing.

## 6. Audit Logging (Action Tracker)
**Status:** ⏳ Pending Implementation
- Create an `AuditLogs` table in PostgreSQL.
- Silently record critical actions (e.g., "Admin updated Party Rate", "Admin Cancelled Bilty #124", "Voucher #51 Detached by Admin").
- This feature is crucial for fraud detection and financial auditing within enterprise software.

## 7. Strict URL Route Guards
**Status:** ⏳ Pending Implementation
- Implement Higher-Order Components (HOC) or protected layouts in React Router.
- Prevent operators from bypassing UI constraints by manually typing restricted URLs (e.g., `/admin/rates` or `/admin/cash`) into the browser's address bar.

## 8. Final Packaging & Deployment (Electron)
**Status:** ⏳ Pending Phase
- Containerize the build environment utilizing Docker (solely for the developer).
- Use `electron-builder` to package the React frontend, Node backend, and a portable PostgreSQL binary into a single, seamless `TMS-Setup.exe` Windows installer for the client.
