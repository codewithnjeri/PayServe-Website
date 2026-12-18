export const requestLabels = {
  demo: "Demo request",
  quote: "Quotation request",
  enquiry: "Sales enquiry",
};

export function requestKind(value: unknown): keyof typeof requestLabels {
  return value === "quote" || value === "enquiry" ? value : "demo";
}
