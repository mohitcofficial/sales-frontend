export const createEmptyItem = () => ({
  stateId: "",
  stateName: "",
  cityId: "",
  cityName: "",
  locationId: "",
  locationName: "",
  service: "",
  planName: "",
  duration: 12,
  durationUnit: "months",
  quantity: 1,
  unitPrice: 0,
  discount: 0,
  discountType: "amount",
  taxRate: 18,
});

export const createInitialForm = () => ({
  leadId: "",
  validUntil: "",
  status: "draft",
  taxMode: "exclusive",
  notes: "",
  terms: "",
  summaryVisibility: true,
  items: [createEmptyItem()],
});

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value || 0);

export const calculateItemTotal = (item, taxMode) => {
  const quantity = Math.max(1, Number(item.quantity) || 1);
  const unitPrice = Math.max(0, Number(item.unitPrice) || 0);
  const gross = quantity * unitPrice;

  const discountValue = Math.max(0, Number(item.discount) || 0);

  const discount =
    item.discountType === "percentage"
      ? Math.min(gross, (gross * discountValue) / 100)
      : Math.min(gross, discountValue);

  const net = Math.max(0, gross - discount);
  const rate = Math.max(0, Number(item.taxRate) || 0);

  let taxableAmount = net;
  let taxAmount = 0;
  let total = net;

  if (taxMode === "exclusive") {
    taxAmount = (net * rate) / 100;
    total = net + taxAmount;
  } else if (taxMode === "inclusive") {
    taxAmount = net - net / (1 + rate / 100);
    taxableAmount = net - taxAmount;
  }

  return {
    gross,
    discount,
    taxableAmount,
    taxAmount,
    total,
  };
};

export const calculateQuotation = (items, taxMode) => {
  return items.reduce(
    (acc, item) => {
      const result = calculateItemTotal(item, taxMode);

      acc.subtotal += result.gross;
      acc.discountTotal += result.discount;
      acc.taxableAmount += result.taxableAmount;
      acc.taxTotal += result.taxAmount;
      acc.grandTotal += result.total;

      return acc;
    },
    {
      subtotal: 0,
      discountTotal: 0,
      taxableAmount: 0,
      taxTotal: 0,
      grandTotal: 0,
    },
  );
};
