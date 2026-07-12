import {
  pgTable,
  serial,
  text,
  integer,
  real,
  boolean,
  timestamp,
  jsonb,
  uuid,
} from "drizzle-orm/pg-core";

// States table (for multi-state expansion model)
export const states = pgTable("states", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  status: text("status").notNull().default("coming_soon"), // 'live' | 'coming_soon'
  launchQuarter: text("launch_quarter"), // e.g. 'Live Now' or 'Q4 2026'
  baseMultiplier: real("base_multiplier").notNull().default(1.0),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Cities table linked to states
export const cities = pgTable("cities", {
  id: serial("id").primaryKey(),
  stateId: integer("state_id")
    .notNull()
    .references(() => states.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  status: text("status").notNull().default("coming_soon"), // 'live' | 'coming_soon'
  isFeatured: boolean("is_featured").default(false),
  heroTagline: text("hero_tagline").notNull(),
  address: text("address"),
  phone: text("phone"),
  designerCount: integer("designer_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Users table (Role based: customer, admin, designer, sales)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  phone: text("phone"),
  role: text("role").notNull().default("customer"), // 'customer' | 'admin' | 'designer' | 'sales'
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// User sessions for custom auth
export const sessions = pgTable("sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
});

// Portfolio Projects (with before/after & AI tags)
export const portfolioProjects = pgTable("portfolio_projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  cityId: integer("city_id").references(() => cities.id, { onDelete: "set null" }),
  stateId: integer("state_id").references(() => states.id, { onDelete: "set null" }),
  roomType: text("room_type").notNull(), // 'Living Room' | 'Kitchen' | 'Master Bedroom' | 'Full Home'
  style: text("style").notNull(), // 'Warm Earthy' | 'Scandi Minimal' | 'Modern Luxury' | 'Traditional Contemporary'
  description: text("description").notNull(),
  beforeImageUrl: text("before_image_url").notNull(),
  afterImageUrl: text("after_image_url").notNull(),
  galleryImages: jsonb("gallery_images").$type<string[]>().default([]),
  budget: text("budget").notNull(), // e.g. '₹8.5 Lakhs'
  durationDays: integer("duration_days").notNull().default(45),
  isFeatured: boolean("is_featured").default(false),
  aiTags: jsonb("ai_tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Verified Customer Reviews / Testimonials
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  customerName: text("customer_name").notNull(),
  customerRole: text("customer_role").notNull(), // e.g. 'Software Engineer, Gachibowli'
  cityId: integer("city_id").references(() => cities.id, { onDelete: "set null" }),
  rating: integer("rating").notNull().default(5),
  comment: text("comment").notNull(),
  photoUrl: text("photo_url"),
  isVerified: boolean("is_verified").default(true),
  projectTag: text("project_tag"), // e.g. '3 BHK Modular Kitchen & Living, Hyderabad'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Blog posts / Little Ray Magazine
export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(), // 'Design Tips' | 'Budget Guide' | 'Material 101' | 'Expansion News'
  tags: jsonb("tags").$type<string[]>().default([]),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  authorName: text("author_name").notNull().default("Little Ray Design Studio"),
  readTimeMinutes: integer("read_time_minutes").notNull().default(5),
  isPublished: boolean("is_published").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Shop Furnishings Product Catalogue
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(), // 'Lighting' | 'Seating' | 'Storage' | 'Accents' | 'Rugs & Drapes'
  price: integer("price").notNull(), // in INR
  originalPrice: integer("original_price").notNull(),
  description: text("description").notNull(),
  dimensions: text("dimensions").notNull(),
  material: text("material").notNull(),
  imageUrl: text("image_url").notNull(),
  inStock: boolean("in_stock").default(true),
  rating: real("rating").notNull().default(4.8),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Leads & CRM Pipeline
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  cityId: integer("city_id").references(() => cities.id, { onDelete: "set null" }),
  stateId: integer("state_id").references(() => states.id, { onDelete: "set null" }),
  source: text("source").notNull().default("consultation"), // 'calculator' | 'consultation' | 'ai_chat' | 'contact'
  status: text("status").notNull().default("New"), // 'New' | 'Contacted' | 'Site Visit' | 'Quoted' | 'Booked' | 'In Progress' | 'Delivered'
  notes: text("notes"),
  budgetRange: text("budget_range"),
  preferredSlot: text("preferred_slot"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Saved / Submitted Price Calculator Quotes
export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  guestName: text("guest_name"),
  guestEmail: text("guest_email"),
  guestPhone: text("guest_phone"),
  cityId: integer("city_id").references(() => cities.id, { onDelete: "set null" }),
  stateId: integer("state_id").references(() => states.id, { onDelete: "set null" }),
  bhkSize: text("bhk_size").notNull(), // '1 BHK' | '2 BHK' | '3 BHK' | '4+ BHK / Villa'
  sqft: integer("sqft").notNull(),
  materialTier: text("material_tier").notNull(), // 'budget' | 'premium' | 'luxury'
  selectedRooms: jsonb("selected_rooms").$type<string[]>().default([]),
  addOns: jsonb("add_ons").$type<string[]>().default([]),
  totalEstimatedCost: integer("total_estimated_cost").notNull(),
  stateMultiplier: real("state_multiplier").notNull().default(1.0),
  status: text("status").notNull().default("Saved"), // 'Saved' | 'Submitted' | 'Reviewed' | 'Approved'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// User Wishlist (saved portfolio projects and furnishings products)
export const wishlistItems = pgTable("wishlist_items", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  projectId: integer("project_id").references(() => portfolioProjects.id, { onDelete: "cascade" }),
  productId: integer("product_id").references(() => products.id, { onDelete: "cascade" }),
  itemType: text("item_type").notNull(), // 'project' | 'product'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Waitlist Signups for Coming Soon States/Cities
export const waitlistSignups = pgTable("waitlist_signups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  interestedQuarter: text("interested_quarter"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Customer uploaded room photos for consultation & AI tagging
export const roomPhotos = pgTable("room_photos", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  photoUrl: text("photo_url").notNull(),
  roomType: text("room_type").notNull().default("General Interior"),
  aiTags: jsonb("ai_tags").$type<string[]>().default([]),
  status: text("status").notNull().default("Uploaded"), // 'Uploaded' | 'Reviewed' | 'Consultation Scheduled'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Simulated Twilio / SendGrid Notification Hooks Log
export const notificationLogs = pgTable("notification_logs", {
  id: serial("id").primaryKey(),
  recipient: text("recipient").notNull(),
  type: text("type").notNull(), // 'email' | 'sms'
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  status: text("status").notNull().default("sent"), // 'sent' | 'failed'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
