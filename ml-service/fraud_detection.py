# simple fraud detection rules with a mock confidence score

def assess_claim(claim):
    """Return a confidence score and recommendation for a claim.
    claim is expected to have fields: workerLocation, disruptionLocation, amount,
    expectedAmount, frequency, isDuplicate (bool).
    """
    score = 0.0
    reasons = []

    # mismatch location
    if claim.get('workerLocation') and claim.get('disruptionLocation'):
        if claim['workerLocation'] != claim['disruptionLocation']:
            score += 0.5
            reasons.append('location_mismatch')

    # duplicate
    if claim.get('isDuplicate'):
        score += 0.7
        reasons.append('duplicate_claim')

    # high amount relative to expected
    expected = claim.get('expectedAmount', 0)
    if expected > 0 and claim.get('amount', 0) > expected * 1.5:
        score += 0.3
        reasons.append('high_amount')

    # frequency
    freq = claim.get('frequency', 0)
    if freq > 5:
        score += 0.2
        reasons.append('high_frequency')

    # normalize to 0-1
    confidence = min(1.0, score)

    decision = 'approve' if confidence < 0.5 else 'review'

    return {
        'confidenceScore': confidence,
        'decision': decision,
        'reasons': reasons
    }
