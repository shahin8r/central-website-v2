import { z } from "zod";
const text = z.string().nullish();
const number = z.number().nullish();
const flag = z.boolean().nullish();
export const record = z.record(z.string(), z.unknown());
const section = record.nullish();
export const documentSchema = z.object({
  id: z.string(),
  name: text,
  extension: text,
  url: text,
  category: text,
});
export const imageSchema = z.object({
  imageId: z.string(),
  text,
  name: text,
  category: text,
  orderNumber: number,
  showImageOnInternet: flag,
  url: text,
});
export const basicSchema = z.object({
  id: z.string(),
  streetAddress: text,
  areaName: text,
  price: number,
  status: z.object({ id: z.union([z.string(), z.number()]), name: text }),
  mainImage: imageSchema.nullish(),
  dateChanged: text,
  bidding: flag,
});
export const listSchema = z.array(z.record(z.string(), z.unknown()));
export const estateSchema = z.object({
  estateId: z.string(),
  customerId: text,
  advertiseOn: z.object({
    homepage: flag,
    hideAddress: flag,
    hidePrice: flag,
    showAsSoonForSale: flag,
    showAsComming: flag,
    showAsReferenceHousing: flag,
    imageIds: z.array(z.string()).nullish(),
    documents: z.array(documentSchema).nullish(),
    links: z
      .array(
        z.object({
          text,
          category: text,
          links: z.array(z.string()).nullish(),
        }),
      )
      .nullish(),
  }),
  baseInformation: record,
  assignment: z.object({
    responsibleBroker: text,
    additionalContact: text,
    status: z
      .object({ id: z.union([z.string(), z.number()]), name: text })
      .nullish(),
  }),
  description: z
    .object({
      sellPhrase: text,
      sellingHeading: text,
      generally: text,
      shortSellingDescription: text,
      longSellingDescription: text,
      wayDescription: text,
      other: text,
    })
    .nullish(),
  images: z.array(imageSchema).nullish(),
  houseInterior: section,
  interior: z
    .object({
      numberOfRooms: number,
      numberOfBedroom: number,
      generealDescription: text,
      rooms: z.array(z.object({ heading: text, text })).nullish(),
    })
    .nullish(),
  price: z
    .object({ startingPrice: number, finalPrice: number, text })
    .nullish(),
  association: record.nullish(),
  building: section,
  ventilation: section,
  energyDeclaration: section,
  floorAndElevator: section,
  participationAndRepairFund: section,
  operation: section,
  electricity: section,
  predge: section,
  balconyPatio: section,
  tvAndBroadband: section,
  surrounding: section,
  date: section,
  plot: section,
  tax: section,
  rightsAndEasements: section,
  internetSettings: z.object({ bidSetting: text }).nullish(),
  bids: z
    .array(
      z.object({
        id: z.string(),
        alias: text,
        amount: z.number(),
        dateAndTime: z.string(),
        cancelled: flag,
      }),
    )
    .nullish(),
  viewingSettings: z
    .object({
      missingViewingTimeDescription: text,
      showOneViewingTimeOnInternet: flag,
    })
    .nullish(),
  viewings: z
    .array(
      z.object({
        id: z.string(),
        date: text,
        startTime: text,
        endTime: text,
        commentary: text,
        bookableFromInternet: flag,
        bookingUrl: text,
        showOnInternet: flag,
      }),
    )
    .nullish(),
});
export const associationSchema = record;
export const brokerSchema = z.object({
  userId: z.string(),
  userName: text,
  public: flag,
  archived: flag,
  publicPhonenumber: text,
  cellPhone: text,
  telePhone: text,
  emailAddress: text,
  image: imageSchema.nullish(),
  title: text,
});
export const viewingSchema = z.object({
  id: z.string(),
  startsAt: z.string(),
  endsAt: z.string(),
  showOnInternet: flag,
  bookableFromInternet: flag,
  noLaterThen: text,
  bookingUrl: text,
  commentary: text,
  participantPerTimeSlot: number,
  timeSlots: z
    .array(
      z.object({
        id: z.string(),
        startsAt: z.string(),
        endsAt: z.string(),
        participants: z.array(z.unknown()).nullish(),
      }),
    )
    .nullish(),
});
export type Estate = z.infer<typeof estateSchema>;
export type EstateBasic = z.infer<typeof basicSchema>;
export type Viewing = z.infer<typeof viewingSchema>;
export type Broker = z.infer<typeof brokerSchema>;
export type VitecRecord = Record<string, unknown>;
export type Contact = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};
export const estateTypes = {
  housingCooperativeses: "GetHousingCooperative",
  houses: "GetHouse",
  cottages: "GetCottage",
  plots: "GetPlot",
  farms: "GetFarm",
  condominiums: "GetCondominium",
  foreignProperties: "GetForeignProperty",
  commercialPropertys: "GetCommercialProperty",
  projects: "GetProject",
  premises: "GetPremises",
} as const;
export type EstateType = keyof typeof estateTypes;
export type EstateReference = EstateBasic & {
  type: EstateType;
  municipalityCode?: string;
};
