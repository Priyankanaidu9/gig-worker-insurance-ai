# Testing & Integration Guide

## Pre-Testing Checklist

Before starting tests, ensure:
- [ ] MongoDB is running locally
- [ ] Backend dependencies installed (`npm install` in backend/)
- [ ] Frontend dependencies installed (`npm install` in frontend/)
- [ ] Python installed and ML dependencies (`pip install -r requirements.txt` in ml-service/)
- [ ] Port 3000 is available (backend)
- [ ] Port 5173 is available (frontend)

## Step-by-Step Testing Guide

### Phase 1: Setup & Database Seeding (5 minutes)

#### 1.1 Start MongoDB
```bash
# Windows
mongod --dbpath "C:\data\db"

# macOS/Linux
mongod
```

**Expected Output**:
```
listening on localhost:27017
```

#### 1.2 Seed Database
```bash
cd backend
node seed.js
```

**Expected Output**:
```
✅ Admin created: admin@insurance.com / admin123
✅ Worker created: rajesh@worker.com / worker123
✅ Worker created: priya@worker.com / worker123
...
🎉 Database seeded successfully!
```

### Phase 2: Start Services (3 minutes)

#### 2.1 Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

**Expected Output**:
```
Server running on port 3000
Database connected
API available at http://localhost:3000/api
```

#### 2.2 Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

**Expected Output**:
```
Local:   http://localhost:5173/
ready in 500ms
```

#### 2.3 Check Health
```bash
curl http://localhost:3000/api/health
```

**Expected Response**:
```json
{"status":"Server is running"}
```

### Phase 3: Authentication Testing (5 minutes)

#### Test 3.1: Worker Login

1. Open http://localhost:5173 in browser
2. Click Login
3. Select Role: **Worker**
4. Email: `rajesh@worker.com`
5. Password: `worker123`
6. Click Login
7. **Expected**: Redirected to worker dashboard

#### Test 3.2: Admin Login

1. Click Logout (or use new browser tab)
2. Select Role: **Admin**
3. Email: `admin@insurance.com`
4. Password: `admin123`
5. Click Login
6. **Expected**: Redirected to admin dashboard

#### Test 3.3: Worker Registration

1. Click "Register here" link
2. Fill form:
   - Name: Test New Worker
   - Email: newworker@test.com
   - Phone: 9876543210
   - Platform: Zomato
   - Location: Mumbai
   - Income: 850
   - Password: password123
   - Confirm: password123
3. Click Register
4. **Expected**: Redirected to login page
5. Login with new credentials

### Phase 4: Policy Management (5 minutes)

#### Test 4.1: Create Policy

As logged-in worker:

1. Click "Insurance Policy" button
2. Set **Max Daily Compensation**: 500
3. Click **"Calculate Risk Score"** button
4. **Expected**: See risk score and premium calculation
   - Risk Score: 50-75
   - Premium: 100-200 per week
5. Click **"Activate Policy"** button
6. **Expected**: Success message "Policy created successfully!"

#### Test 4.2: View Active Policy

1. Go to Worker Dashboard
2. Check **Policy Status** card
3. **Expected**: Shows:
   - ✓ Policy Active
   - ✓ Weekly Premium (₹XXX)
   - ✓ Manage Policy button

### Phase 5: Claims Testing (8 minutes)

#### Test 5.1: Simulate Disruption (as Admin)

1. Login as admin
2. Click "Admin Dashboard"
3. Look for **Claims Section**
4. Use API to simulate (since UI may not have button):

```bash
# Get admin token first
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@insurance.com",
    "password": "admin123",
    "role": "admin"
  }'

# Copy the token from response

# Simulate disruption
curl -X POST http://localhost:3000/api/disruptions/simulate \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Delhi",
    "disruptionType": "Extreme Heat",
    "severity": 85
  }'
```

**Expected Response**:
```json
{
  "message": "Disruption simulated successfully",
  "disruption": {...},
  "claimsCreated": 1,
  "claims": [...]
}
```

#### Test 5.2: View Auto-Created Claims

1. Login as worker (Rajesh from Delhi)
2. Click **"My Claims"**
3. **Expected**: See recently created claim with:
   - Status: Pending or Approved
   - Compensation: ₹XXX
   - Fraud Score: Low number
   - Disruption Type: "Extreme Heat"

#### Test 5.3: View Claim Details

1. In Claims page, click **"View Details"** on a claim
2. **Expected**: Modal shows:
   - Claim ID
   - Disruption Type
   - Location
   - Status
   - Compensation Amount
   - Fraud Score
   - Disruption Severity %

### Phase 6: Admin Dashboard Testing (5 minutes)

#### Test 6.1: View Statistics

1. Login as admin
2. Go to Admin Dashboard
3. **Expected**: See stat cards with:
   - Total Workers (≥5)
   - Active Policies (≥4)
   - Claims Filed (≥1)
   - Total Payouts (₹XXX)
   - Disruption Events (≥1)
   - Fraud Flags (0+)

#### Test 6.2: Risk Heatmap

1. Scroll down to risk heatmap section
2. **Expected**: See locations with risk levels:
   - Delhi: High
   - Mumbai: Medium-High
   - Bangalore: Low-Medium
   - etc.

#### Test 6.3: Claims Table

1. Scroll to Claims table
2. **Expected**: See table with columns:
   - Claim ID
   - Worker ID
   - Disruption
   - Location
   - Amount
   - Status
   - Fraud Score
   - Action buttons

### Phase 7: Fraud Detection Testing (3 minutes)

#### Test 7.1: Check Fraud Scores

1. Go to admin dashboard
2. View claims table
3. **Expected**: Fraud Score column shows:
   - Clean claims: <30
   - Suspicious claims: 30-70
   - Flagged claims: >70

#### Test 7.2: Simulate Suspicious Claim

```bash
# Create claim with high fraud indicators
# (Already handled by system)
# Check how fraud detection scores it
```

### Phase 8: Reputation System Testing (3 minutes)

#### Test 8.1: View Worker Reputation

As logged-in worker:

1. Go to Worker Dashboard
2. Check **Reputation Score** card
3. **Expected**: Shows:
   - Score: 0-100
   - Tier: Bronze/Silver/Gold/Platinum
4. Typical new worker: 50 (Silver)

#### Test 8.2: Check Reputation Update

1. After claim processed
2. Check reputation score again
3. **Expected**: Score may increase/decrease based on claim outcome

### Phase 9: Payment Processing (3 minutes)

#### Test 9.1: Approve Payment

As admin:

1. Go to Admin Dashboard
2. Find approved claim
3. Click **"Pay"** button
4. **Expected**: 
   - Claim status changes to "Paid"
   - Transaction ID generated
   - Payment processed message

#### Test 9.2: Verify Payment

As worker:

1. Go to My Claims
2. Find previously paid claim
3. **Expected**: 
   - Status shows "Paid"
   - Payment ID visible

## API Integration Testing

### Using Curl/Postman

#### 1. Authentication Flow

```bash
# Register
POST /api/auth/register
Body: {
  "name": "Test",
  "email": "test@email.com",
  "phone": "1234567890",
  "password": "pass",
  "platform": "Swiggy",
  "location": "Delhi",
  "averageDailyIncome": 700
}

# Login
POST /api/auth/login
Body: {
  "email": "test@email.com",
  "password": "pass",
  "role": "worker"
}

# Get Profile
GET /api/auth/profile
Headers: Authorization: Bearer <token>
```

#### 2. Policy Flow

```bash
# Calculate Risk
POST /api/policies/risk
Headers: Authorization: Bearer <token>
Body: { "location": "Delhi" }

# Create Policy
POST /api/policies
Headers: Authorization: Bearer <token>
Body: {
  "coveragePeriod": 7,
  "maxDailyCompensation": 500
}

# Get Worker Policy
GET /api/policies/worker
Headers: Authorization: Bearer <token>
```

#### 3. Claims Flow

```bash
# Get Worker Claims
GET /api/claims/worker
Headers: Authorization: Bearer <token>

# Get All Claims (admin)
GET /api/claims
Headers: Authorization: Bearer <token>

# Get Claim Details
GET /api/claims/:claimId
Headers: Authorization: Bearer <token>
```

## Troubleshooting Tests

### "Cannot connect to MongoDB"
**Solution**: Start MongoDB service
```bash
mongod --dbpath "C:\data\db"
```

### "Port 3000 already in use"
**Solution**: Kill process or change port
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill
```

### "Frontend not connecting to backend"
**Solution**: Check backend is running and API responses
```bash
curl http://localhost:3000/api/health
```

### "Seed script failed"
**Solution**: Ensure MongoDB is running and database is clean
```bash
mongosh
> use admin
> db.getCollectionNames()  # Check what exists
> db.getCollection("workers").deleteMany({})  # Clean if needed
```

### "Login fails but registration succeeds"
**Solution**: Check password hashing
```bash
# Verify user exists in database
mongosh
> use gig-insurance
> db.workers.findOne({email: "test@test.com"})
```

## Performance Testing

### Load Test API Endpoints

```bash
# Test 100 requests
for i in {1..100}; do
  curl -s http://localhost:3000/api/admin/stats \
    -H "Authorization: Bearer <token>" > /dev/null
  echo "Request $i"
done
```

**Expected**: All requests complete in <1 second

## Data Validation Testing

### Test Invalid Inputs

```bash
# Empty name
POST /api/auth/register
Body: { "name": "", ... }
Expected: 400 Bad Request

# Invalid email
Body: { "email": "not-an-email", ... }
Expected: 400 Bad Request

# Negative income
Body: { "averageDailyIncome": -100, ... }
Expected: 400 Bad Request
```

## Security Testing

### Test Authentication

```bash
# Try without token
GET /api/policies/worker
Expected: 401 Unauthorized

# Try with invalid token
GET /api/policies/worker
Headers: Authorization: Bearer invalid-token
Expected: 401 Unauthorized

# Try with worker accessing admin endpoints
GET /api/admin/stats
Headers: Authorization: Bearer <worker-token>
Expected: 403 Forbidden
```

## Final Verification Checklist

After all tests:

- [ ] All 5 workers registered
- [ ] At least 2 policies created
- [ ] Disruption simulated successfully  
- [ ] Claims auto-created
- [ ] Fraud scores calculated
- [ ] Reputation displayed
- [ ] Admin dashboard shows correct stats
- [ ] Risk heatmap visible
- [ ] Payment processing works
- [ ] No console errors
- [ ] No 404 responses
- [ ] All API endpoints responding
- [ ] Database persisting data

## Expected Test Results

**Success Rate**: ≥95%
**Average API Time**: <200ms
**Fraud Detection**: Working ✓
**Risk Scoring**: Working ✓
**Reputation System**: Working ✓
**UI Responsiveness**: Good ✓

---

**✅ All tests passing = Ready for hackathon demo!**
