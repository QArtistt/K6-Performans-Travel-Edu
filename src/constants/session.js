// Session management
export class SessionManager {
  constructor() {
    this.sessionId = this.generateSessionId();
    this.sessionToken = this.generateSessionToken();
  }

  getSessionId() {
    return this.sessionId;
  }

  getSessionToken() {
    return this.sessionToken;
  }

  // Generate random session ID
  generateSessionId() {
    this.sessionId = Math.floor(Math.random() * 2000000000).toString();
    return this.sessionId;
  }

  // Generate random session token (UUID v4 format)
  generateSessionToken() {
    this.sessionToken = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
    return this.sessionToken;
  }
}
