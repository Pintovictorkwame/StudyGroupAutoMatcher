/**
 * Weighted score factors:
 * (0.5 × Time Overlap) + (0.3 × Study Preference Similarity) + (0.2 × Pace Compatibility)
 */

export const calculateTimeOverlapScore = (userAvailability, targetAvailability) => {
  let totalOverlapSeconds = 0;
  let userTotalSeconds = 0;

  // Helper to convert TIME string to seconds
  const toSeconds = (timeStr) => {
    const [h, m, s] = timeStr.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  };

  // Calculate user's own total availability time for normalization
  userAvailability.forEach(slot => {
    userTotalSeconds += (toSeconds(slot.end_time) - toSeconds(slot.start_time));
  });

  if (userTotalSeconds === 0) return 0;

  // Calculate overlap seconds
  userAvailability.forEach(userSlot => {
    targetAvailability.forEach(targetSlot => {
      if (userSlot.day_of_week === targetSlot.day_of_week) {
        const start = userSlot.start_time > targetSlot.start_time ? userSlot.start_time : targetSlot.start_time;
        const end = userSlot.end_time < targetSlot.end_time ? userSlot.end_time : targetSlot.end_time;
        
        if (start < end) {
          totalOverlapSeconds += (toSeconds(end) - toSeconds(start));
        }
      }
    });
  });

  // Score is percentage of seeker's availability covered by the candidate
  return Math.min(totalOverlapSeconds / userTotalSeconds, 1);
};

export const calculatePreferenceScore = (prefA, prefB) => {
  if (prefA === prefB) return 1.0;
  if (prefA === 'mixed' || prefB === 'mixed') return 0.7;
  // Quiet vs Discussion
  return 0.3;
};

export const calculatePaceScore = (paceA, paceB) => {
  const paceValues = { slow: 0, medium: 1, fast: 2 };
  const valA = paceValues[paceA];
  const valB = paceValues[paceB];
  
  if (valA === undefined || valB === undefined) return 0.5; // Default if missing
  
  return 1 - Math.abs(valA - valB) / 2;
};

export const getTopMatches = (currentUser, candidates, availabilities) => {
  const results = candidates.map(target => {
    const userAvail = availabilities.filter(a => a.user_id === currentUser.id);
    const targetAvail = availabilities.filter(a => a.user_id === target.id);
    
    const timeScore = calculateTimeOverlapScore(userAvail, targetAvail);
    const prefScore = calculatePreferenceScore(currentUser.study_preference, target.study_preference);
    const paceScore = calculatePaceScore(currentUser.pace, target.pace);
    
    const finalScore = (0.5 * timeScore) + (0.3 * prefScore) + (0.2 * paceScore);
    
    return {
      id: target.id,
      name: target.uName,
      score: parseFloat(finalScore.toFixed(2)),
      // Finding overlap description for the response example
      overlap: getOverlapDescription(userAvail, targetAvail)
    };
  });

  return results.sort((a, b) => b.score - a.score).slice(0, 5);
};

// Helper to provide a string like "Mon 10-12" for the response
const getOverlapDescription = (avail1, avail2) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let a1 of avail1) {
    for (let a2 of avail2) {
      if (a1.day_of_week === a2.day_of_week) {
        const start = a1.start_time > a2.start_time ? a1.start_time : a2.start_time;
        const end = a1.end_time < a2.end_time ? a1.end_time : a2.end_time;
        if (start < end) {
          return `${days[a1.day_of_week]} ${start.substring(0, 5)}-${end.substring(0, 5)}`;
        }
      }
    }
  }
  return "None";
};
