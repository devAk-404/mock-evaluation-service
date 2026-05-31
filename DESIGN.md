# Design Overview

## Architecture

The application follows a layered architecture to separate responsibilities and improve maintainability.

```text
Request
   ↓
Validation
   ↓
Controller
   ↓
Use Case
   ↓
AI Provider
   ↓
Rule Engine
   ↓
Remediation Engine
   ↓
Response
```

### API Layer

Responsible for:

* Request handling
* Validation
* Response formatting

### Application Layer

Responsible for:

* Workflow orchestration
* Coordinating evaluation logic

### Domain Layer

Responsible for:

* Business rules
* Remediation generation
* Plugin loading

### Infrastructure Layer

Responsible for:

* AI provider integration
* Resilience mechanisms
* Logging

---

## AI Evaluation Strategy

The PoC uses a mock AI provider that:

* Introduces a 2-second delay
* Generates random scores
* Simulates a 10% failure rate

The AI provider is abstracted behind a factory pattern so that a real AI service can be integrated later without changing business logic.

---

## Remediation Engine

Evaluation results are processed through a rule-based remediation engine.

Current evaluation dimensions:

* Knowledge
* Pacing
* Filler Usage

Scores are compared against role-specific thresholds loaded from plugin configurations.

When a score falls below the threshold, the corresponding remediation module is returned.

---

## Plugin-Based Configuration

Role-specific behavior is configuration-driven.

Examples:

```text
plugins/
├── customer-success.json
├── retail-associate.json
└── sales-executive.json
```

Each plugin contains:

* Thresholds
* Remediation mappings

This allows new roles to be added without code changes.

---

## Resilience Strategy

The service uses the Circuit Breaker pattern through Opossum.

### Failure Flow

```text
Request
   ↓
AI Provider Failure
   ↓
Circuit Breaker
   ↓
Fallback Response
```

Fallback response:

```json
{
  "status": "pending",
  "message": "AI evaluation temporarily unavailable"
}
```

### Benefits

* Prevents cascading failures
* Protects downstream services
* Maintains service availability
* Provides graceful degradation

---

## Structured Logging

The application uses centralized logging for:

* Evaluation start events
* Evaluation completion events
* AI failures

This improves debugging and observability.

---

# Part B: System Design Considerations

## 1. Conversation State Management

### Problem

Students may experience unstable internet connectivity during interviews.

### Proposed Solution

Use Redis to store active interview state and a database for persistence.

### Stored Data

* Interview ID
* Current Question
* Partial Transcript
* Evaluation Progress
* Last Activity Timestamp

### Recovery Flow

```text
Student Disconnects
       ↓
State Stored in Redis
       ↓
Student Reconnects
       ↓
State Retrieved
       ↓
Interview Resumes
```

### Benefits

* Prevents data loss
* Improves user experience
* Supports seamless recovery

---

## 2. Admin Dashboard Versioning & Decoupling

### Problem

Program teams should be able to create, update, review, and publish interview roles without engineering involvement.

### Proposed Workflow

```text
Draft
  ↓
Review
  ↓
Verified
  ↓
Published
```

---

### Database Schema

#### Role

Represents the logical interview role.

```sql
Role
-----
id (PK)
name
created_at
updated_at
```

Example:

| id | name             |
| -- | ---------------- |
| 1  | Customer Success |
| 2  | Retail Associate |
| 3  | Sales Executive  |

---

#### RoleVersion

Stores versioned configurations for a role.

```sql
RoleVersion
-----------
id (PK)
role_id (FK)
version
status
configuration_json
created_by
created_at
verified_by
verified_at
published_at
```

Possible status values:

```text
draft
under_review
verified
published
archived
```

Example:

| id  | role_id | version | status    |
| --- | ------- | ------- | --------- |
| 101 | 1       | 1       | published |
| 102 | 1       | 2       | draft     |

---

### Verification Flow

The Admin Portal follows a controlled approval process.

```text
Create Role
      ↓
Draft
      ↓
Edit
      ↓
Submit for Review
      ↓
Verified
      ↓
Published
```

#### Draft

Program teams can create or modify:

* Job Description
* Questions
* Evaluation Criteria
* Remediation Rules

Changes remain invisible to students.

#### Review

A reviewer validates:

* Question quality
* Threshold definitions
* Remediation mappings
* Role relevance

#### Verified

The configuration is marked as:

```text
verified
```

and becomes eligible for publishing.

#### Published

The configuration becomes active for new interviews.

Only one version can be published for a role at any given time.

---

### Safe Publishing Strategy

#### Problem

An administrator publishes Version 2 while students are actively taking interviews using Version 1.

#### Solution

Each interview stores the role version that was active when the interview started.

```sql
Interview
---------
id
user_id
role_id
role_version_id
status
```

Example:

A student starts an interview using:

```text
Customer Success v1
```

The interview stores:

```text
role_version_id = 101
```

Even if:

```text
Customer Success v2
```

is later published, the active interview continues using v1.

New interviews automatically receive v2.

### Benefits

* No disruption to active interviews
* Full reproducibility of results
* Safe rollout of new configurations
* Complete audit trail

---

## 3. Scaling to 5,000 Concurrent Students

### Proposed Architecture

```text
                Load Balancer
                       │
         ┌─────────────┴─────────────┐
         │                           │
     API Instance 1             API Instance 2
         │                           │
         └─────────────┬─────────────┘
                       │
                  Message Queue
                 (RabbitMQ / SQS)
                       │
           ┌───────────┴───────────┐
           │                       │
      Worker 1                Worker 2
           │                       │
           └───────────┬───────────┘
                       │
                    AI Service
```

---

### Queue-Based Processing

Use RabbitMQ or Amazon SQS to absorb spikes in AI evaluation requests.

Benefits:

* Smooth traffic spikes
* Prevent service overload
* Horizontal worker scaling
* Better fault tolerance

---

### Redis Caching

Cache:

* Role configurations
* Active interview state
* Frequently used prompts
* Session metadata

Benefits:

* Reduced database load
* Faster response times
* Improved scalability

---

### Audio Streaming for Low-Bandwidth Networks

Instead of uploading entire recordings:

```text
Audio Chunks
      ↓
Streaming STT
      ↓
Partial Evaluation
```

Benefits:

* Lower latency
* Faster AI responses
* Reduced bandwidth requirements
* Better experience on unstable networks

---

### Observability

For production deployments:

* Structured Logging
* Metrics Collection
* Alerting
* Distributed Tracing

These capabilities help identify bottlenecks, monitor AI latency, and improve operational reliability.

---

## Future Improvements

* Real AI provider integration
* Retry queues for failed evaluations
* Persistent storage for evaluations
* Authentication and authorization
* Real-time interview monitoring
* Analytics dashboard
* Multi-tenant role management
* Auto-scaling worker infrastructure
