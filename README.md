# Mock Interview Evaluation Service

## Overview

This project is a Proof of Concept (PoC) interview evaluation service built using Node.js and Express.

The service:

* Accepts interview evaluation requests.
* Simulates AI-based scoring.
* Evaluates candidate performance against role-specific thresholds.
* Generates remediation recommendations.
* Handles AI failures gracefully using a Circuit Breaker pattern.

---

## Architecture

The application follows a layered architecture:

Request → Validation → Controller → Use Case → AI Provider → Rule Engine → Remediation Engine → Response

### Layers

#### API Layer

* Routes
* Controllers
* Validators

#### Application Layer

* Use Cases
* Workflow orchestration

#### Domain Layer

* Business Rules
* Remediation Engine
* Plugin Loader

#### Infrastructure Layer

* AI Provider
* Circuit Breaker
* Logging

---

## Features

### Interview Evaluation

Accepts interview data including:

* Interview ID
* User ID
* Role Configuration
* Transcript
* Audio Metadata

### Mock AI Evaluation

Simulates:

* 2-second processing delay
* Random score generation
* 10% service failure rate

### Remediation Engine

Provides recommendations when evaluation scores fall below configured thresholds.

### Plugin-Based Role Configuration

Role-specific thresholds and remediation mappings are stored in JSON configuration files.

Examples:

* customer-success.json
* retail-associate.json
* sales-executive.json

New roles can be added without modifying application code.

### Resilience

Uses a Circuit Breaker pattern (Opossum) to gracefully handle AI service failures.

### Structured Logging

Logs important application events including:

* Evaluation started
* Evaluation completed
* AI evaluation failure

---

## Project Structure

```text
src/
├── api/
├── application/
├── config/
├── domain/
├── infrastructure/
├── plugins/
├── shared/
├── app.js
```

---

## Installation

```bash
npm install
```

---

## Running the Application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

## Health Check

```http
GET /health
```

Response:

```json
{
  "success": true,
  "status": "UP"
}
```

---

## API Endpoint

### Evaluate Interview

```http
POST /api/v1/evaluate
```

Request:

```json
{
  "interview_id": "int-9901",
  "user_id": "user-445",
  "role_config": {
    "role": "Customer Success"
  },
  "transcript": "candidate answer",
  "audio_metadata": {
    "duration_seconds": 12,
    "filler_word_count": 3
  }
}
```

---

## Successful Response

```json
{
  "success": true,
  "data": {
    "interviewId": "int-9901",
    "userId": "user-445",
    "evaluationTimestamp": "2026-05-31T14:00:00.000Z",
    "scores": {
      "knowledge": 7,
      "pacing": 6,
      "filler_usage": 5
    },
    "remediation": [],
    "status": "completed"
  }
}
```

---

## Fallback Response

```json
{
  "success": true,
  "data": {
    "interviewId": "int-9901",
    "userId": "user-445",
    "status": "pending",
    "message": "AI evaluation temporarily unavailable"
  }
}
```

---

## Assumptions

* AI evaluation is mocked for demonstration purposes.
* Role configurations are file-based.
* Scores are randomly generated.
* Evaluation results are threshold-driven.
* No persistent database storage is used in the PoC.

---

## Future Improvements

* Real AI provider integration
* Retry queue for failed evaluations
* Persistent storage
* Authentication and authorization
* Metrics and monitoring
* Distributed tracing
* Versioned role configurations
* Background worker processing
