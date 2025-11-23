/**
 * CHAT SYSTEM SPECIFICATIONS
 * --------------------------
 * Defines the WebSocket Protocol, Event Maps, and Optimistic UI behavior.
 */

// 1. WebSocket Event Map
export const SocketEvents = {
  // Client -> Server
  JOIN_GROUP: 'join_group',       // Payload: { groupId: string }
  SEND_MESSAGE: 'send_message',   // Payload: MessagePayload
  TYPING_START: 'typing_start',   // Payload: { groupId: string, userId: string }
  TYPING_STOP: 'typing_stop',     // Payload: { groupId: string, userId: string }

  // Server -> Client
  RECEIVE_MESSAGE: 'receive_message', // Payload: GroupMessage
  USER_JOINED: 'user_joined',         // Payload: { userId: string, name: string }
  USER_TYPING: 'user_typing',         // Payload: { userId: string, name: string }
};

// 2. Sample Payloads
export interface MessagePayload {
  id: string;           // Client-generated temporary ID
  groupId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;    // ISO String
  type: 'TEXT' | 'IMAGE';
}

// 3. Optimistic UI States
export const OptimisticConfig = {
  // Visual styling for pending messages
  pendingOpacity: 0.6,
  pendingIcon: 'clock', // Show clock icon while status === 'sending'
  
  // Timeout before marking as 'error' if no ack received
  timeoutMs: 5000, 
  
  // Retry policy
  maxRetries: 3
};

// 4. Error Handling Codes
export const ChatErrorCodes = {
  ERR_CONN_LOST: 'Connection lost',
  ERR_MSG_REJECTED: 'Message content rejected (policy)',
  ERR_GROUP_CLOSED: 'Group is closed',
};
