# 06 - Claim Submission Form

## User Story
As a customer, I want to submit an insurance claim through a web form so that I can report incidents and upload supporting documents.

## Acceptance Criteria
- [ ] Form fields: Date of Occurrence, Location, Cause (select), Description, Documents
- [ ] PolicyId is pre-filled from URL parameter (?policyId=XXX)
- [ ] Cause dropdown options: Accident, Theft, Damage, Delay/Interruption, Other
- [ ] Document upload supports PDF and Word files
- [ ] Multiple files can be uploaded
- [ ] Clear validation messages on all fields
- [ ] Success state with confirmation message
- [ ] Error state with retry option
- [ ] Loading state during submission

## Out of Scope
- Draft saving
- Claim editing after submission
- Email confirmation
