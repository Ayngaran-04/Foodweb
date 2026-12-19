import { FoodListing } from '../types';

// Helper to set timestamps relative to now
const now = Date.now();
const minutesFromNow = (mins: number) => new Date(now + mins * 60 * 1000).toISOString();
const hoursAgo = (hours: number) => new Date(now - hours * 3600 * 1000).toISOString();

export const INITIAL_LISTINGS: FoodListing[] = [
  {
    id: 'FW-1001',
    batchCode: 'FW-1001',
    title: 'Surplus Banquet Buffet: Roasted Chicken & Pilaf Rice',
    donor: {
      id: 'd-1',
      name: 'Grand Hyatt Executive Catering',
      type: 'CATERER',
      phone: '+1 (555) 349-8201',
      address: 'Grand Ballrooms, 109 Market St, Financial District',
      lat: 37.7922,
      lng: -122.3995,
      rating: 4.9,
      verified: true,
      hygienePermitNo: 'CA-DPH-84920'
    },
    category: 'COOKED_MEALS',
    servingsCount: 65,
    weightKg: 28.5,
    preparedAt: hoursAgo(1.5),
    expiresAt: minutesFromNow(75), // 1h 15m remaining (Urgent!)
    storageRequirement: 'HOT_ABOVE_60C',
    dietaryTags: ['Halal Certified', 'Nut-Free'],
    allergens: ['Dairy (Butter)'],
    packaging: 'Insulated Food-Grade Thermal Foil Trays',
    goodSamaritanCertified: true,
    status: 'AVAILABLE',
    qrSecurityToken: 'FW-SEC-7719-HYATT-BANQUET',
    handshakeOtp: '4829',
    auditTrail: [
      {
        id: 'aud-1',
        timestamp: hoursAgo(1.5),
        action: 'BATCH_PREPARED',
        actor: 'Head Chef Marco (Grand Hyatt)',
        verified: true
      },
      {
        id: 'aud-2',
        timestamp: hoursAgo(0.5),
        action: 'LISTING_PUBLISHED',
        actor: 'Banquet Ops Manager',
        verified: true
      }
    ]
  },
  {
    id: 'FW-1002',
    batchCode: 'FW-1002',
    title: 'Artisan Sourdough, Baguettes & Brioche Pastries',
    donor: {
      id: 'd-2',
      name: 'Tartine & Co. Artisan Bakery',
      type: 'BAKERY',
      phone: '+1 (555) 782-9012',
      address: '600 Guerrero St, Mission District',
      lat: 37.7615,
      lng: -122.4241,
      rating: 4.95,
      verified: true,
      hygienePermitNo: 'CA-DPH-12049'
    },
    category: 'BAKERY_BREAD',
    servingsCount: 45,
    weightKg: 18.0,
    preparedAt: hoursAgo(6),
    expiresAt: minutesFromNow(180), // 3 hours remaining
    storageRequirement: 'ROOM_TEMP',
    dietaryTags: ['Vegetarian', 'Vegan Options'],
    allergens: ['Gluten', 'Sesame'],
    packaging: 'Bakery Kraft Wax Liners & Bread Crates',
    goodSamaritanCertified: true,
    status: 'CLAIMED',
    qrSecurityToken: 'FW-SEC-8902-TARTINE-BREAD',
    handshakeOtp: '6194',
    claim: {
      id: 'cl-1',
      receiverName: 'St. Vincent de Paul Community Dining Room',
      receiverType: 'COMMUNITY_KITCHEN',
      claimedAt: hoursAgo(0.25),
      contactPerson: 'Director Sarah Jenkins',
      deliveryNeeded: true
    },
    auditTrail: [
      {
        id: 'aud-3',
        timestamp: hoursAgo(1),
        action: 'LISTING_PUBLISHED',
        actor: 'Shift Lead Elena',
        verified: true
      },
      {
        id: 'aud-4',
        timestamp: hoursAgo(0.25),
        action: 'CLAIMED_BY_RECEIVER',
        actor: 'St. Vincent de Paul Shelter',
        verified: true
      }
    ]
  },
  {
    id: 'FW-1003',
    batchCode: 'FW-1003',
    title: 'Organic Produce Crates: Mixed Greens, Heirloom Tomatoes & Squash',
    donor: {
      id: 'd-3',
      name: 'Whole Harvest Urban Grocers',
      type: 'SUPERMARKET',
      phone: '+1 (555) 912-3344',
      address: '1750 California St, Pacific Heights',
      lat: 37.7904,
      lng: -122.4234,
      rating: 4.8,
      verified: true,
      hygienePermitNo: 'CA-DPH-99214'
    },
    category: 'PRODUCE',
    servingsCount: 110,
    weightKg: 46.0,
    preparedAt: hoursAgo(4),
    expiresAt: minutesFromNow(240), // 4 hours remaining
    storageRequirement: 'CHILLED_UNDER_4C',
    dietaryTags: ['Vegan', 'Gluten-Free', 'Organic'],
    allergens: ['None'],
    packaging: 'Ventilated Food Distribution Crates',
    goodSamaritanCertified: true,
    status: 'DISPATCHED',
    qrSecurityToken: 'FW-SEC-3321-WHOLE-PRODUCE',
    handshakeOtp: '3350',
    claim: {
      id: 'cl-2',
      receiverName: 'Lighthouse Youth & Family Center',
      receiverType: 'SHELTER',
      claimedAt: hoursAgo(0.8),
      contactPerson: 'Case Worker Marcus Reed',
      deliveryNeeded: true
    },
    volunteerDispatch: {
      missionId: 'vol-mis-77',
      volunteerId: 'vol-301',
      volunteerName: 'Alex Thorne (Verified Hero)',
      volunteerPhone: '+1 (555) 402-9981',
      vehicleType: 'VAN_REFRIGERATED',
      currentStep: 'IN_TRANSIT',
      pickedUpAt: hoursAgo(0.2),
      tempVerifiedAtPickup: 3.2
    },
    auditTrail: [
      {
        id: 'aud-5',
        timestamp: hoursAgo(2),
        action: 'LISTING_PUBLISHED',
        actor: 'Produce Supervisor Dev',
        verified: true
      },
      {
        id: 'aud-6',
        timestamp: hoursAgo(0.8),
        action: 'CLAIMED_BY_RECEIVER',
        actor: 'Lighthouse Center',
        verified: true
      },
      {
        id: 'aud-7',
        timestamp: hoursAgo(0.5),
        action: 'VOLUNTEER_DISPATCH_ASSIGNED',
        actor: 'Alex Thorne',
        verified: true
      },
      {
        id: 'aud-8',
        timestamp: hoursAgo(0.2),
        action: 'FOOD_PICKED_UP_FROM_DONOR',
        actor: 'Alex Thorne (Temp: 3.2°C logged)',
        verified: true
      }
    ]
  },
  {
    id: 'FW-1004',
    batchCode: 'FW-1004',
    title: 'Individual Pre-Packaged Bento Lunches (Salmon Teriyaki & Tofu)',
    donor: {
      id: 'd-4',
      name: 'Omni Corporate Tech HQ Cafeteria',
      type: 'RESTAURANT',
      phone: '+1 (555) 234-5678',
      address: '500 Howard St, SOMA',
      lat: 37.7885,
      lng: -122.3972,
      rating: 4.88,
      verified: true,
      hygienePermitNo: 'CA-DPH-67123'
    },
    category: 'COOKED_MEALS',
    servingsCount: 50,
    weightKg: 22.0,
    preparedAt: hoursAgo(2),
    expiresAt: minutesFromNow(45), // 45 mins remaining (HIGH URGENCY)
    storageRequirement: 'CHILLED_UNDER_4C',
    dietaryTags: ['Pescatarian', 'Vegetarian Options'],
    allergens: ['Soy', 'Fish', 'Sesame'],
    packaging: 'Eco-Compostable Sealed Meal Trays',
    goodSamaritanCertified: true,
    status: 'AVAILABLE',
    qrSecurityToken: 'FW-SEC-5544-OMNI-BENTO',
    handshakeOtp: '8912',
    auditTrail: [
      {
        id: 'aud-9',
        timestamp: hoursAgo(2),
        action: 'BATCH_PREPARED',
        actor: 'Executive Chef Hiro',
        verified: true
      },
      {
        id: 'aud-10',
        timestamp: hoursAgo(1),
        action: 'LISTING_PUBLISHED',
        actor: 'Sustainability Lead Tara',
        verified: true
      }
    ]
  },
  {
    id: 'FW-1005',
    batchCode: 'FW-1005',
    title: 'Pantry Staples: Whole Milk, Greek Yogurt & Sharp Cheddar',
    donor: {
      id: 'd-5',
      name: 'Metro Distribution Hub',
      type: 'SUPERMARKET',
      phone: '+1 (555) 888-2910',
      address: '2200 Jerrold Ave, Bayview',
      lat: 37.7425,
      lng: -122.3951,
      rating: 4.75,
      verified: true,
      hygienePermitNo: 'CA-DPH-44102'
    },
    category: 'DAIRY_PERISHABLE',
    servingsCount: 85,
    weightKg: 35.0,
    preparedAt: hoursAgo(8),
    expiresAt: minutesFromNow(360),
    storageRequirement: 'CHILLED_UNDER_4C',
    dietaryTags: ['Vegetarian', 'Gluten-Free'],
    allergens: ['Milk / Lactose'],
    packaging: 'Original Sealed Commercial Cartons',
    goodSamaritanCertified: true,
    status: 'AVAILABLE',
    qrSecurityToken: 'FW-SEC-2098-METRO-DAIRY',
    handshakeOtp: '7410',
    auditTrail: [
      {
        id: 'aud-11',
        timestamp: hoursAgo(1.5),
        action: 'LISTING_PUBLISHED',
        actor: 'Inventory Logistics Officer Dan',
        verified: true
      }
    ]
  }
];
