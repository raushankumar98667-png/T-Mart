# Agent Guidelines & Memory Configuration

## Autonomous Execution Directive (User Authorized)
- **Automatic Execution**: You are explicitly authorized to work autonomously without requesting manual permission for routine operations, executing terminal commands, editing files, compiling code, and launching services.
- **Zero Friction**: Proactively run commands, fix issues, and submit changes automatically without blocking on permission questions.
- **Persisted in Memory**: This rule is permanently active for this workspace.

## E-Commerce Ecosystem Architecture & Operation
- **Backend API**: Spring Boot REST API on port `8080` located at `D:\ecommerce-ecosystem\backend-api` (using Java, Spring Data JPA, and in-memory H2 database).
- **Customer Storefront**: Vanilla JS SPA on port `5500` located at `D:\ecommerce-ecosystem\website-user`.
- **Owner Dashboard**: Vanilla JS SPA on port `5501` located at `D:\ecommerce-ecosystem\website-owner` (protected by `X-Owner-Key: SecretOwnerKey2026`).
- **One-Click Launchers**:
  - `start-all.bat`: Launches Backend (8080), Customer Portal (5500), and Owner Portal (5501).
  - `start-backend.bat`: Launches Spring Boot API.
  - `start-user-portal.bat`: Launches Customer Storefront.
  - `start-owner-portal.bat`: Launches Owner Dashboard.
- **Real-Time Sync**: Owner catalog updates and status modifications reflect live on the customer portal via background sync polling.
