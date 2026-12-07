export const restaurantProfile = {
  name: "LE VERGER",
  city: "Ngaoundéré",
  country: "Cameroun",
  phone: "+237 699 44 64 19",
  address: "Centre commercial, centre-ville de Ngaoundéré, en face de la Maison Orange",
  tagline: "Le goût du partage, au cœur de Ngaoundéré."
} as const;

export function formatPhoneLink(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
