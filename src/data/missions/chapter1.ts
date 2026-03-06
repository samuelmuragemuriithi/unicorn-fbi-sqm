export const missions = [
    {
      id: 1,
      rank: "Probationary Agent",
      title: "The Coffee Shop Lead",
      briefing: "Trace the network logs from Star-Caps. We need MAC addresses after 14:00.",
      expectedQuery: "SELECT mac_address FROM network_logs WHERE connection_time > '14:00'",
      difficulty: "Easy"
    }
  ];