export type Condition = "GOOD" | "FAIR" | "POOR";
export type AvailabilityStatus = "AVAILABLE" | "UNAVAILABLE";
export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface User {
  id: number;
  name: string;
  email: string;
  userType?: string;
}

export interface Plant {
  id: number;
  title: string;
  plantType: string;
  description: string;
  condition: Condition;
  availabilityStatus: AvailabilityStatus;
  owner: User;
  createdAt: string;
  updatedAt: string;
}

export interface TradeRequest {
  id: number;
  plant: Plant;
  requester: User;
  requestStatus: RequestStatus;
  message?: string;
  createdAt: string;
  updatedAt: string;
}
