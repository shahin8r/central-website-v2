# Vitec contracts and public field map

Vitec is the source of truth for each property. The v604 prototype defines presentation only; no example room copy, association text, prices, bid history, viewing times or documents are used as live data.

## API contracts

Official documentation checked during implementation:

- [Estate list](https://connect.maklare.vitec.net/Help/Api/POST-Estate-GetEstateList): POST criteria with customer, statuses and municipality; response is an array of grouped estate collections.
- [Housing cooperative](https://connect.maklare.vitec.net/Help/Api/GET-Estate-GetHousingCooperative), [cottage](https://connect.maklare.vitec.net/Help/Api/GET-Estate-GetCottage), [project](https://connect.maklare.vitec.net/Help/Api/GET-Estate-GetProject), [premises](https://connect.maklare.vitec.net/Help/Api/GET-Estate-GetPremises): detail endpoint depends on collection. Projects require `projectId`; other types use `estateId`. Houses/cottages use `houseInterior`, not `interior`.
- [Public user](https://connect.maklare.vitec.net/Help/Api/GET-User-GetUser): returns an **array** even when filtering by user ID. Public name is `userName`; email is `emailAddress`. Only public, non-archived matching brokers are displayed.
- [Advertising association](https://connect.maklare.vitec.net/Help/Api/GET-Advertising-Association-customerId-associationId): `descriptions` and `economy` are separate sections. Estate `association.overridenDescriptions` / `overridenEconomy` override these values. Null override values inherit the base value; explicitly empty strings suppress it.
- [Viewings](https://connect.maklare.vitec.net/Help/Api/GET-Viewing-customerId-estateId): public future viewings with `startsAt`, `endsAt`, `bookableFromInternet`, `noLaterThen`, and `timeSlots`. Participant records are used only to assess capacity, never returned to the browser.
- [New viewing participant](https://connect.maklare.vitec.net/Help/Api/POST-Viewing-customerId-viewingId-timeSlotId-Participant): includes **customerId** in the path. Real viewing and time-slot IDs are mandatory. Confirmation, reminder, deadline and capacity options are explicit. No automatic write retries.
- [Interest](https://connect.maklare.vitec.net/Help/Api/POST-Interest-SendInterestAndContactOnEstate): submits a contact and estate ID, notifying the broker.
- [Bidding settings](https://connect.maklare.vitec.net/Help/ResourceModel?modelName=Common_BidSetting): exact values are `DontShowBidding`, `ShowBidding`, `ShowHighestBid`, and **`ShowBiddhistory`**. Unknown settings fail closed. Cancelled bids are excluded; highest bid is selected by amount.

## Reference detail sections

| UI content | Vitec source |
| --- | --- |
| Availability / upcoming / sold | `assignment.status`, list status, `advertiseOn.homepage`, `showAsSoonForSale`, `showAsComming` |
| Address, district, municipality | `baseInformation.objectAddress`; honor `advertiseOn.hideAddress` |
| Starting / final price | `price.startingPrice`, `price.finalPrice`; honor `advertiseOn.hidePrice` |
| Heading and short/long description | `description.sellingHeading`, `sellPhrase`, `shortSellingDescription`, `longSellingDescription`, `generally` |
| Rooms and room descriptions | `interior` or `houseInterior`, including its `rooms` array |
| Living/other area, source, fee and fee explanation | `baseInformation.livingSpace`, `otherSpace`, `areaSource`, `areaSourceComment`, `monthlyFee`, `commentary` |
| Apartment IDs | `baseInformation.apartmentNumberRegistration`, `apartmentNumber` |
| Annual-fee share, association share, repair fund | `participationAndRepairFund` |
| Indirect net debt and explanation | `participationAndRepairFund.indirectNetDebt`, `indirectNetDebtComment` |
| Operating cost breakdown and explanation | `operation.sum`, `heating`, `electricity`, `waterAndDrain`, `insurance`, `sanitation`, `chimneySweeping`, `roadCommunity`, `roadCharge`, `maintenance`, `other`, `personsInTheHousehold`, `commentary` |
| Electricity consumption | `electricity.powerConsumptionKWH` |
| Pledged status | `predge.pawned` |
| Building, heating, windows, renovations | `building` |
| Floor/elevator | `floorAndElevator` |
| Ventilation and inspection | `ventilation` |
| Energy declaration, performance, primary energy, class | `energyDeclaration` |
| Association identity, apartment/local counts, taxation | Advertising association identity fields |
| Ownership policies, ground ownership, transfer/pledge fees | Merged association `economy` |
| Association description, renovations, shared spaces, parking, courtyard, other | Merged association `descriptions` |
| Balcony, patio, TV/broadband, neighbourhood | `balconyPatio`, `tvAndBroadband`, `surrounding` |
| Documents | `advertiseOn.documents` plus association documents, deduplicated by file ID |
| Gallery / floor plans | Public `images` sorted by `orderNumber`; floor-plan category separated from photos |
| Property video | Vimeo embeds or URLs in `advertiseOn.links` with category `Media`; validated player URLs only, appended after photos in the gallery |
| Public media/external links | `advertiseOn.links`, validated HTTP(S) URLs |
| Responsible broker | `assignment.responsibleBroker` → public User API |
| Bids | `bids` plus `internetSettings.bidSetting` |
| Viewing / booking | Viewing API with current visibility, deadline, capacity and slot IDs |

`lib/vitec/fields.ts` is the executable allowlist of rendered facts. It deliberately does not dump arbitrary API fields: raw data can contain private contacts, internal notes and financial-account fields. Additional property-type-specific sections should be added with explicit public field mappings, not by exposing raw response objects.

No live Vitec payload could be fetched in the restricted execution environment. Contract tests use synthetic API-shaped data; a read-only live verification against the account is still required to validate permissions and actual payload variants.

### Viewing access fallback

If the separate Viewing endpoint returns 401 or 403, listing rendering uses the estate response’s public `viewings` (`startTime`, `endTime`, `commentary`, `bookingUrl`). This is the [documented estate Viewing model](https://connect.maklare.vitec.net/Help/ResourceModel?modelName=Common_Viewing), distinct from the booking-slot model. No slots are invented, and participant fields are stripped. On-site booking still requires a fresh successful strict Viewing request; the public Vitec booking URL remains available when supplied and enabled. Other upstream errors continue to fail regeneration to preserve the previous cached page.

### Booking form

The on-site form uses the v604 layout and real Viewing/time-slot IDs. A single
slot is selected automatically; multiple slots remain selectable. Reminders are
sent as minutes (0, 30, 60, 120, 180, 240), with 30 selected initially. Vitec
receives `smsReminder` based on the selected reminder, `mailConfirmation: true`,
and `smsConfirmation: false` to suppress the immediate SMS confirmation. The success
screen appears only after the server accepts the booking and shows the selected
slot and property. Availability is rechecked on submission without changing ISR.

Run `yarn vitec:check --viewings ESTATE_ID` for a read-only Viewing endpoint
access check. This does not create a participant or prove write permission.
The implementation-session check could not resolve the API host (`EAI_AGAIN`);
no live bookings or confirmations were sent. When slot access is unavailable,
the existing public Vitec booking link remains the fallback.

For a redacted request/response trace, run
`yarn vitec:check --viewings ESTATE_ID --verbose`. It logs the actual Request
passed to fetch: method, URL, application headers, body and redirect policy,
plus response status, timing and selected diagnostic headers. Error bodies are
limited to 4096 bytes; known credentials are redacted. Successful response
bodies are omitted. This diagnostic only makes read requests and never books.
