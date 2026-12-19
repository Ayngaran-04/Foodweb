export type DonorType = 'RESTAURANT' | 'SUPERMARKET' | 'HOUSEHOLD' | 'EVENT' | 'BAKERY' | 'CATERER';

export type FoodCategory = 
  | 'COOKED_MEALS' 
  | 'BAKERY_BREAD' 
  | 'PRODUCE' 
  | 'DAIRY_PERISHABLE' 
  | 'PACKAGED_PANTRY';

export type StorageRequirement = 
  | 'HOT_ABOVE_60C' 
  | 'CHILLED_UNDER_4C' 
  | 'ROOM_TEMP' 
  | 'FROZEN';

export type ListingStatus = 
  | 'AVAILABLE' 
  | 'CLAIMED' 
  | 'DISPATCHED' 
  | 'DELIVERED' 
  | 'EXPIRED';

export type VolunteerStep = 
  | 'ACCEPTED' 
  | 'AT_DONOR' 
  | 'IN_TRANSIT' 
  | 'ARRIVED_RECIPIENT' 
  | 'COMPLETED';

export interface DonorInfo {
  id: string;
  name: string;
  type: DonorType;
  phone: string;
  address: string;
  lat: number;
  lng: number;
  rating: number;
  verified: boolean;
  hygienePermitNo: string;
}

export interface ClaimInfo {
  id: string;
  receiverName: string;
  receiverType: 'SHELTER' | 'FOOD_BANK' | 'COMMUNITY_KITCHEN' | 'ORPHANAGE';
  claimedAt: string;
  notes?: string;
  contactPerson: string;
  deliveryNeeded: boolean;
}

export interface VolunteerMission {
  missionId: string;
  volunteerId: string;
  volunteerName: string;
  volunteerPhone: string;
  vehicleType: 'CAR' | 'VAN_REFRIGERATED' | 'MOTORBIKE' | 'BICYCLE';
  currentStep: VolunteerStep;
  pickedUpAt?: string;
  deliveredAt?: string;
  tempVerifiedAtPickup?: number; // e.g. 64°C
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  verified: boolean;
}

export interface FoodListing {
  id: string;
  batchCode: string; // e.g., FW-8921
  title: string;
  donor: DonorInfo;
  category: FoodCategory;
  servingsCount: number;
  weightKg: number;
  preparedAt: string;
  expiresAt: string;
  storageRequirement: StorageRequirement;
  dietaryTags: string[];
  allergens: string[];
  packaging: string;
  goodSamaritanCertified: boolean;
  status: ListingStatus;
  qrSecurityToken: string;
  handshakeOtp: string; // 4-digit code for verification
  claim?: ClaimInfo;
  volunteerDispatch?: VolunteerMission;
  auditTrail: AuditEvent[];
}

export interface SystemStats {
  totalMealsRescued: number;
  totalKgDiverted: number;
  pickupsCompleted: number;
  partnerOrgsCount: number;
  co2AvertedKg: number;
  waterSavedLiters: number;
  activeRescues: number;
}
