# Product Design Document: MilletGlobal

## 1. Visual Identity & Aesthetic Direction: "Earth meets Cloud"

**Concept:**
The design philosophy bridges the raw, organic nature of agriculture with the precision of global trade. We avoid the "dusty" or "poverty-focused" tropes often seen in agri-NGO sites. Instead, we elevate Millet to a luxury superfood status while maintaining authentic roots.

**Color Palette:**
*   **Golden Millet (Primary):** `#D4A373` - Used for primary actions for Farmers, highlights, and warmth.
*   **Export Blue (Secondary):** `#0F172A` (Slate-900) - Represents trust, maritime trade, and corporate buyers.
*   **Soil & Stone (Neutral):** `#E5E5E5` and `#FAFAF9` (Stone-50) - Backgrounds that feel organic, not clinical.
*   **Harvest Green (Accent):** `#4D7C0F` - Used sparingly for "Organic" verification and success states.

**Typography:**
*   **Headings:** *Playfair Display* or *Merriweather*. A high-contrast serif that evokes the feeling of a premium food magazine or a wine label.
*   **UI/Body:** *Inter* or *Manrope*. A highly legible geometric sans-serif that works perfectly for data tables, logistics tracking, and small mobile screens.

**Imagery Strategy:**
*   **Macro Textures:** Extreme close-ups of millet grains as abstract background elements (low opacity).
*   **Hero Portraits:** High-definition, dignified portraits of farmers looking directly at the camera (not looking down/working), treating them as business partners.

## 2. User Experience (UX) Strategy

### Farmer Persona (The Seller) - "High Accessibility"
*   **Design Principle:** *Thumb-Friendly & Voice-First.*
*   **Interface:**
    *   **Card-Based UI:** Large touch targets. No complex tables.
    *   **Visual Inputs:** Instead of asking for "Foxtail Millet", show a photo of the grain.
    *   **Voice/Mic Integration:** "Press and hold to record product details" button for descriptions.
    *   **Offline Mode:** App caches data so farmers can work in the field and sync when they reach a connectivity zone.
    *   **WhatsApp Bridge:** Critical alerts (Orders, Payments) are mirrored to WhatsApp via API.

### Global Buyer Persona (The Importer) - "Data & Trust"
*   **Design Principle:** *Bloomberg for Grains.*
*   **Interface:**
    *   **Data Density:** High information density on desktop. Sortable tables, price history charts.
    *   **Trust Signals:** Verified badges (ISO, Organic, Fair Trade) must be prominent next to every price.
    *   **Pricing Transparency:** Toggle switches for "Farm Gate Price" vs. "FOB" (Free on Board) vs. "CIF" (Cost, Insurance, Freight).
    *   **Comparison Dashboard:** Side-by-side comparison of nutrient profiles and export capabilities.

## 3. Feature Architecture (The Two-Tier Model)

**UI Differentiation:**
*   **Self-Service (Free):** Presented as a "Directory/Marketplace." The UI feels open, browsable, and direct. The CTA is "Contact Farmer."
*   **Full-Service (Premium):** Presented as a "Managed Procurement Solution." The UI shifts to a project management view. The CTA is "Request Concierge Quote."

**Partner Directory Flow (Self-Service):**
1.  **Search:** Buyer selects "Logistics," "Inspection," or "Legal."
2.  **Filter:** Filter by Route (e.g., Mumbai to Rotterdam) or Certification type.
3.  **Connect:** Direct "Send Inquiry" form that goes to the partner. MilletGlobal takes no fee but tracks the connection for analytics.

## 4. Technical Stack Recommendation

**Core Stack:**
*   **Frontend (Web):** React 18 + TypeScript + Tailwind CSS.
*   **Mobile:** React Native (sharing 70% of business logic/hooks with Web).
*   **Backend:** Node.js (NestJS) for scalability and real-time sockets.
*   **Database:** PostgreSQL (Relational data for orders) + Redis (Caching).

**Specific APIs:**
*   **Currency:** *Open Exchange Rates API* for real-time INR to USD/EUR conversion.
*   **Shipping:** *Freightos API* or *Maersk API* for indicative shipping rates.
*   **Translation:** *Google Cloud Translation API* or *DeepL* for seamless Hindi/Kannada <-> English chat.
*   **Communication:** *Twilio* for SMS/WhatsApp integration.
*   **Payments:** *Stripe Connect* (handling complex marketplace split payments and international transfers).

## 5. Deliverables (Implemented in Code)

The accompanying code implements:
1.  **Landing Page:** High-impact segmentation.
2.  **Buyer Dashboard:** Data-heavy, trust-focused.
3.  **Farmer Dashboard:** Visual, simplified, mobile-first.
4.  **Partner Directory:** Filterable resource for DIY buyers.
5.  **Services Toggle:** Clear value proposition between models.
