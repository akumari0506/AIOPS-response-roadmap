export interface Retrospective {
  id: string;
  snow_incident_id: string;
  snow_incident_sys_id: string;
  nr_issue_id?: string;
  account_id: string;
  title: string;
  affected_services: string[];
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  created_at: string;
  updated_at: string;
  published_at?: string;
  status: 'draft' | 'published' | 'archived';
  quality_score: number;
  sections: Section[];
  published_destinations: string[];
}

export interface Section {
  id: string;
  title: string;
  sources: ('snow' | 'nr' | 'slack' | 'zoom' | 'ai')[];
  content: string;
  type: 'text' | 'timeline' | 'metrics' | 'list';
  data?: any;
}

export const MOCK_RETRO: Retrospective = {
  id: "retro_abc123",
  snow_incident_id: "INC0012345",
  snow_incident_sys_id: "sys_abc123",
  nr_issue_id: "123456789",
  account_id: "10581561",
  title: "API Gateway Timeout",
  affected_services: ["OrderAPI", "PaymentAPI"],
  priority: "P1",
  created_at: "2026-04-03T10:45:00Z",
  updated_at: "2026-04-03T11:15:00Z",
  status: "draft",
  quality_score: 95,
  published_destinations: [],
  sections: [
    {
      id: "exec_summary",
      title: "Executive Summary",
      sources: ["snow", "nr", "ai"],
      type: "text",
      content: "The incident was a P1 outage affecting the OrderAPI and PaymentAPI services. Root cause was identified as connection pool exhaustion in the API Gateway triggered by a surge in retry logic from the MobileApp-iOS client. Resolution involved scaling the gateway nodes and adjusting retry parameters."
    },
    {
      id: "timeline",
      title: "Timeline",
      sources: ["snow", "nr", "slack"],
      type: "timeline",
      content: "",
      data: [
        { time: "10:00 AM", event: "Incident Opened in ServiceNow", source: "snow" },
        { time: "10:05 AM", event: "Error rate spike detected in New Relic", source: "nr" },
        { time: "10:12 AM", event: "@sre-team: 'Investigating gateway logs'", source: "slack" },
        { time: "10:42 AM", event: "Incident Resolved", source: "snow" }
      ]
    },
    {
      id: "rca",
      title: "Root Cause Analysis",
      sources: ["nr", "slack", "zoom", "ai"],
      type: "text",
      content: "Connection pool exhaustion in the API Gateway. The surge in traffic from the iOS app update caused the gateway to run out of available connections to downstream services. This was exacerbated by aggressive retry logic in the client app which created a feedback loop."
    },
    {
      id: "impact",
      title: "Impact Assessment",
      sources: ["snow", "nr"],
      type: "metrics",
      content: "",
      data: {
        duration: 42,
        errors: 15402,
        users: 12500
      }
    },
    {
      id: "resolution",
      title: "Resolution Steps",
      sources: ["snow", "slack"],
      type: "text",
      content: "1. Restarted API Gateway nodes to clear hung connections.\n2. Flushed Redis cache to reduce load on backend services.\n3. Implemented temporary rate limiting on the MobileApp-iOS user agent."
    },
    {
      id: "action_items",
      title: "Action Items",
      sources: ["slack", "zoom", "ai"],
      type: "list",
      content: "",
      data: [
        { item: "Update retry logic in iOS App", assignee: "@jdoe", date: "2026-04-10" },
        { item: "Increase connection pool size in Gateway", assignee: "@sre", date: "2026-04-05" }
      ]
    },
    {
      id: "lessons",
      title: "Lessons Learned",
      sources: ["slack", "zoom", "ai"],
      type: "text",
      content: "Monitoring for connection pool saturation was insufficient. We need better alerting on gateway resource utilization. The feedback loop between client retries and server capacity needs to be addressed with circuit breakers."
    }
  ]
};
