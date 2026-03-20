# AI-Powered Parametric Insurance for Gig Workers

## 1. Project Title

AI-Powered Parametric Insurance for Gig Workers

## 2. Problem Statement

Gig workers (delivery, drivers, freelancers) lack reliable insurance.
Traditional insurance is often not suitable because it has:

- Slow claims
- Manual verification
- No real-time protection

## 3. Solution Overview

We built a parametric insurance platform that:

- Uses AI and real-time triggers
- Supports automated payout decisions
- Calculates weekly premium dynamically

What has been implemented in this project:

- User authentication (register, login, current user) with JWT
- Policy activation and policy fetch APIs
- Disruption simulation and worker-specific disruption tracking
- Claim listing and status update flows
- Admin stats API
- ML service with risk and fraud endpoints
- Frontend dashboards for worker and admin journeys

## 4. Persona-Based Scenarios

### Persona 1: Delivery Partner (Ravi)

- Works 10 hrs/day
- Risks: accident, weather

Scenario:

1. Heavy rain is detected in Ravi's area.
2. Platform records this as a parametric trigger.
3. Related disruption is linked to covered workers.
4. Claim can be auto-reviewed and payout can be processed quickly.

## 5. Workflow (VERY IMPORTANT)

1. User signs up and logs in.
2. AI service assigns risk signal.
3. Weekly premium is calculated from worker profile and risk.
4. System monitors triggers:
   - Weather
   - Location risk
   - Work hours
5. If trigger occurs, claim is evaluated and payout is initiated automatically or routed for review.

## 6. Weekly Premium Model

Weekly premium depends on:

- Work hours
- Location risk
- Past claims
- Reputation score

Example:

Premium = Base + Risk Factor + Usage Factor

## 7. Parametric Triggers

Defined triggers:

- Weather: heavy rain, flood
- Accident detection
- High-risk zones
- Long working hours

Why parametric:

- Fast payouts
- No manual claims paperwork
- Transparent rules

## 8. Platform Choice (IMPORTANT QUESTION)

Chosen platform: Mobile App

Why Mobile:

- Gig workers operate from phones during active jobs
- Best fit for real-time tracking
- Easy GPS and sensor integration

## 9. AI/ML Integration

Current models/services in this project:

- Risk Scoring Model (`/risk`): classifies worker risk as Low/Medium/High
- Fraud Detection Model (`/fraud`): returns confidence score, reasons, and decision (`approve` or `review`)
- Premium Prediction: rule-based premium formula integrated in pricing flow
- Reputation Signal: derived from claim behavior and consistency signals

### How ML differentiates real vs fake delivery partners

Current implemented logic uses fraud signals to flag suspicious partner behavior:

- Location mismatch: worker location does not match disruption location
- Duplicate patterns: repeated duplicate claims
- Amount anomaly: claimed amount is far above expected amount
- High claim frequency: unusually frequent claims in short windows

Decision behavior:

- Low fraud confidence score -> treated as likely genuine (real)
- High fraud confidence score -> marked suspicious (potential fake) and sent to review

Planned upgrade:

- Replace pure rules with a supervised classifier trained on historical genuine vs fraudulent partner/claim records
- Add features like account age, ride/delivery consistency, device pattern, and KYC verification status

## 10. Tech Stack

Frontend:

- React + Vite

Backend:

- Node.js + Express

Database:

- MongoDB

AI/ML Service:

- Python + Flask

External Integrations:

- Weather API (for trigger ingestion)
- Maps/GPS API (for geolocation risk checks)

## 11. Development Plan

Phase 1: Idea + Design

- Problem framing and architecture planning completed

Phase 2: UI Prototype

- Landing, auth, worker dashboard, and admin dashboard screens completed

Phase 3: Backend + AI

- Core APIs, auth, claims, disruption flow, and ML endpoints completed

Phase 4: Integration

- Frontend-backend-ML integration completed for end-to-end demo workflow

## 12. Extra (Add this for bonus)

Security considerations:

- JWT authentication for protected APIs
- Password hashing for user credentials
- Role-aware access control pattern for admin/worker actions
- Environment-based secret management

Scalability:

- Service separation: frontend, backend, and ML service
- MongoDB schema-based modular data model
- Trigger monitoring and payout logic can be moved to queue/event workers for scale
