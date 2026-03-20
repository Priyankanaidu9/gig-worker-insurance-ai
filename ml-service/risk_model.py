# simple rule-based risk scoring

def compute_risk(data):
    """Compute a risk score (Low/Medium/High) based on input dictionary.
    Expected keys: location, historicalWeatherRisk (0-10), pollutionLevel (AQI), disruptionHistory (count)
    """
    # defaults
    weather = data.get('historicalWeatherRisk', 0)
    pollution = data.get('pollutionLevel', 0)
    disruptions = data.get('disruptionHistory', 0)

    score = 0
    if weather >= 7:
        score += 2
    elif weather >= 4:
        score += 1

    if pollution >= 300:
        score += 2
    elif pollution >= 150:
        score += 1

    if disruptions >= 5:
        score += 2
    elif disruptions >= 2:
        score += 1

    # assign category
    if score >= 4:
        return 'High'
    elif score >= 2:
        return 'Medium'
    else:
        return 'Low'
