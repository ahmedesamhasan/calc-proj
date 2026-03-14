const analyticsLayer = window.ageCalculatorAnalytics || [];
window.ageCalculatorAnalytics = analyticsLayer;

function normalizePayload(payload = {}) {
  return {
    timestamp: new Date().toISOString(),
    ...payload,
  };
}

export function trackEvent(eventName, payload = {}) {
  analyticsLayer.push({
    event: eventName,
    ...normalizePayload(payload),
  });

  document.dispatchEvent(
    new CustomEvent('agecalculator:track', {
      detail: {
        event: eventName,
        payload: normalizePayload(payload),
      },
    })
  );
}

export function getAnalyticsLayer() {
  return analyticsLayer;
}
