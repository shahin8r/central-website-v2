import { z } from "zod";
import { VitecTransport, type ClientConfig, VitecError } from "./transport";
import {
  listSchema,
  basicSchema,
  estateSchema,
  brokerSchema,
  associationSchema,
  viewingSchema,
  estateTypes,
  type EstateType,
  type EstateReference,
  type Contact,
} from "./schemas";
export class VitecClient {
  readonly transport: VitecTransport;
  constructor(
    readonly config: ClientConfig,
    fetcher?: typeof fetch,
  ) {
    this.transport = new VitecTransport(config, fetcher);
  }
  private async read<T>(
    path: string,
    schema: z.ZodType<T>,
    body?: unknown,
  ): Promise<T> {
    const data = await this.transport.json(
      path,
      body ? { method: "POST", body, read: true } : {},
    );
    const result = schema.safeParse(data);
    if (!result.success) throw new VitecError(502, path.split("?")[0]);
    return result.data;
  }
  private query(params: Record<string, string>) {
    return new URLSearchParams({
      customerId: this.config.customerId,
      ...params,
    }).toString();
  }
  async listEstates(
    countyMunicipalityCode: string,
  ): Promise<EstateReference[]> {
    const groups = await this.read("Estate/GetEstateList", listSchema, {
      customerId: this.config.customerId,
      statuses: [{ id: "2" }, { id: "3" }, { id: "4" }],
      countyMunicipalityCode,
    });
    return groups.flatMap((group) =>
      Object.keys(estateTypes).flatMap((type) => {
        const items = group[type];
        if (items == null) return [];
        const parsed = z.array(basicSchema).safeParse(items);
        if (!parsed.success) throw new VitecError(502, "Estate/GetEstateList");
        return parsed.data.map((item) => ({
          ...item,
          type: type as EstateType,
          municipalityCode: countyMunicipalityCode,
        }));
      }),
    );
  }
  estate(id: string, type: EstateType) {
    return this.read(
      `Estate/${estateTypes[type]}?${this.query({ [type === "projects" ? "projectId" : "estateId"]: id, onlyFutureViewings: "true" })}`,
      estateSchema,
    );
  }
  async broker(id: string) {
    const users = await this.read(
      `User/GetUser?${this.query({ UserId: id })}`,
      z.array(brokerSchema),
    );
    return (
      users.find((u) => u.userId === id && u.public === true && !u.archived) ??
      null
    );
  }
  association(id: string) {
    return this.read(
      `Advertising/Association/${encodeURIComponent(this.config.customerId)}/${encodeURIComponent(id)}`,
      associationSchema,
    );
  }
  viewings(id: string) {
    return this.read(
      `Viewing/${encodeURIComponent(this.config.customerId)}/${encodeURIComponent(id)}`,
      z.array(viewingSchema),
    );
  }
  // Public estate information remains usable without viewing-module access.
  // Booking validation continues to use the strict viewings() method above.
  async listingViewings(id: string) {
    try {
      return await this.viewings(id);
    } catch (error) {
      if (error instanceof VitecError && [401, 403].includes(error.status)) {
        return null;
      }
      throw error;
    }
  }
  image(id: string, options: Record<string, string> = {}) {
    return this.transport.request(
      `Image/GetImage?${this.query({ imageId: id, ...options })}`,
      { binary: true },
    );
  }
  document(id: string) {
    return this.transport.request(
      `File/GetFile?${this.query({ fileId: id })}`,
      { binary: true },
    );
  }
  private person(contact: Contact) {
    const now = new Date().toISOString();
    return {
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: { emailAddress: contact.email },
      cellPhone: contact.phone,
      customerId: this.config.customerId,
      approval: true,
      approvalDate: now,
      gdprApprovalDate: now,
      obtainThrough: "Interest",
    };
  }
  interest(estateId: string, contact: Contact) {
    return this.transport.json("Interest/SendInterestAndContactOnEstate", {
      method: "POST",
      body: { estateId, updatePerson: this.person(contact), notifyUser: true },
    });
  }
  bookViewing(
    viewingId: string,
    timeSlotId: string,
    contact: Contact,
    reminderTime = 0,
  ) {
    return this.transport.json(
      `Viewing/${encodeURIComponent(this.config.customerId)}/${encodeURIComponent(viewingId)}/${encodeURIComponent(timeSlotId)}/Participant`,
      {
        method: "POST",
        body: {
          updatePerson: this.person(contact),
          participated: false,
          reminderTime,
          smsReminder: reminderTime > 0,
          mailConfirmation: true,
          smsConfirmation: false,
          returnBookingId: false,
          options: {
            enableBookingLimitValidation: true,
            isDeadlineValidationEnabled: true,
          },
        },
      },
    );
  }
}
