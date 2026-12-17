export type ProductStatus = "active" | "planned";

export type ProductModule = {
  id: "bridging" | "business-lending" | "development" | "invoice";
  name: string;
  status: ProductStatus;
  secured: boolean;
  summary: string;
};

/** Bridging is the only active product. Later products plug in beside it. */
export const products: readonly ProductModule[] = [
  {
    id: "bridging",
    name: "Bridging finance",
    status: "active",
    secured: true,
    summary: "Short-term finance secured on UK property. First product on the platform.",
  },
  {
    id: "business-lending",
    name: "Business lending",
    status: "planned",
    secured: false,
    summary: "SME facilities. Modelled in the product registry and not offered in this release.",
  },
  {
    id: "development",
    name: "Development finance",
    status: "planned",
    secured: true,
    summary: "Construction and development facilities. Not offered in this release.",
  },
  {
    id: "invoice",
    name: "Invoice finance",
    status: "planned",
    secured: false,
    summary: "Receivables finance. Not offered in this release.",
  },
];

export function activeProducts(): ProductModule[] {
  return products.filter((product) => product.status === "active");
}
